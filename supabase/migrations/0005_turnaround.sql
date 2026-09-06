-- Free-text production/turnaround estimate shown on the product page
-- (e.g. "3-5 business days", "1-2 weeks for bulk orders").
alter table public.products
  add column if not exists turnaround text;
