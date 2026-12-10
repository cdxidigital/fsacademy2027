-- Signed-in page opens. No query strings, notes, or message text.
create table if not exists visit_log (
  id text primary key,
  user_id text not null,
  path text not null,
  created_at timestamptz not null default now()
);

create index if not exists visit_log_user_created_idx on visit_log (user_id, created_at desc);
