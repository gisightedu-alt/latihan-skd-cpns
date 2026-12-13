create table public.progress(
  user_id uuid primary key references auth.users on delete cascade,
  nama text, data jsonb not null default '{}', updated_at timestamptz default now());
alter table public.progress enable row level security;
create policy "data sendiri" on public.progress for all to authenticated
  using (auth.uid()=user_id) with check (auth.uid()=user_id);
