-- 1. Crear la tabla pública 'profiles'
create table public.profiles (
  -- Relación directa con la tabla oculta de autenticación
  id uuid references auth.users on delete cascade primary key,
  
  -- Datos obligatorios del registro y marketing
  full_name text not null,
  email text unique not null, -- Copia del correo para facilitar el marketing
  country_code text,
  phone text,
  newsletter boolean default false,
  
  -- Datos de Identificación (Nuevos)
  document_type text,   -- Ejemplo: 'CC', 'CE', 'NIT', 'Pasaporte'
  document_number text, -- Número de identificación del usuario
  
  -- Control de Roles y Estados Generales
  role text not null default 'cliente' check (role in ('cliente', 'vendedor', 'admin')),
  account_status text not null default 'activo' check (account_status in ('activo', 'suspendido', 'baneado')),
  
  -- Datos de envío (Inician vacíos hasta el checkout o edición de perfil)
  shipping_address text,
  shipping_city text,
  shipping_state text,
  shipping_zip_code text,
  shipping_notes text,
  
  -- Datos del Cliente Vendedor (Opcionales, inician vacíos)
  store_name text,
  store_description text,
  seller_status text not null default 'ninguno' check (seller_status in ('ninguno', 'pendiente', 'aprobado', 'suspendido')),
  
  -- Fechas de auditoría
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Habilitar la seguridad de filas (RLS) para proteger los datos de tus usuarios
alter table public.profiles enable row level security;

-- 3. Crear la función del Trigger (El clonador automático de datos)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, country_code, phone, newsletter, role, account_status, seller_status)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email, -- Aquí Supabase copia el email automáticamente para tus campañas de marketing
    coalesce(new.raw_user_meta_data->>'country_code', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce((new.raw_user_meta_data->>'newsletter')::boolean, false),
    'cliente',       -- Todos nacen siendo clientes normales
    'activo',        -- Cuenta activa por defecto
    'ninguno'        -- Aún no es vendedor
  );
  return new;
end;
$$ language plpgsql security definer;

-- 4. Crear el disparador en la base de datos
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
