-- Create the invoices table
create table public.invoices (
  id uuid default gen_random_uuid() primary key,
  vendor_name text not null,
  date date not null,
  total_amount numeric(10, 2) not null,
  tax_rate integer not null,
  currency text default 'EUR',
  skr_account text not null,
  status text default 'pending',
  image_url text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS)
-- For this "freelancer app" example, we'll allow public access or you can configure auth
alter table public.invoices enable row level security;

-- Simple policy for public access (adjust as needed for security)
create policy "Public access"
on public.invoices for all
using (true)
with check (true);
