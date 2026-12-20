begin;

-- Conserva la relación existente entre el cargo y sus recibos de abono.
alter table public.pagos add column if not exists nombre_concepto text
  check (nombre_concepto is null or char_length(btrim(nombre_concepto)) between 1 and 120);

commit;
