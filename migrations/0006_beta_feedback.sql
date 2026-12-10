create table if not exists beta_feedback (
  id text primary key,
  user_id text,
  page text not null,
  kind text not null,
  comment text not null,
  created_at timestamptz not null default now()
);

create index if not exists beta_feedback_created_at_idx on beta_feedback (created_at desc);
