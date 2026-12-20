begin;

alter table public.recibos_abonos
  add column if not exists codigo_verificacion uuid not null default gen_random_uuid();

create unique index if not exists recibos_abonos_codigo_verificacion_idx
  on public.recibos_abonos (codigo_verificacion);

create or replace function public.verificar_recibo_programacion(codigo uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select case
      when upper(coalesce(r.estatus::text, '')) = 'CANCELADO' then 'cancelado'
      else 'registrado'
    end
    from public.recibos_abonos r
    where r.codigo_verificacion = codigo
  ), 'no_encontrado');
$$;

revoke all on function public.verificar_recibo_programacion(uuid) from public;
grant execute on function public.verificar_recibo_programacion(uuid) to anon, authenticated;

commit;
