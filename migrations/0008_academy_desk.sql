-- Staff who can open the academy desk. Not a learner role.
create table if not exists academy_staff (
  user_id text primary key,
  email text not null,
  created_at timestamptz not null default now()
);
