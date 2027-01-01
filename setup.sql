create table public.records (
  user_id uuid not null references auth.users on delete cascade,
  key text not null,
  value jsonb not null,
  primary key (user_id, key)
);
alter table public.records enable row level security;
grant select, insert, update, delete on public.records to authenticated;
create policy "own rows" on public.records for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
