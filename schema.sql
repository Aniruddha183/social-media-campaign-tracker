-- Create the campaigns table
create table campaigns (
  id uuid default gen_random_uuid() primary key,
  campaign_name text not null,
  platform text not null check (platform in ('Instagram', 'Facebook', 'Twitter', 'LinkedIn')),
  status text not null check (status in ('Planned', 'Active', 'Completed')),
  budget numeric not null,
  start_date date not null,
  end_date date not null,
  notes text,
  generated_caption text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table campaigns enable row level security;

-- Create a policy that allows all operations for now (public/anon access for demo)
-- logic: true creates a permissive policy.
-- In production, you would check auth.uid()
create policy "Enable all access for all users" on campaigns
for all
using (true)
with check (true);
