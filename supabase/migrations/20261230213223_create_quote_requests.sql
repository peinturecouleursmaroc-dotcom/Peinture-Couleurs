/*
# Quote requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) - customer name
  - `phone` (text, not null) - customer phone
  - `city` (text, not null) - project city
  - `project_type` (text, not null) - type of painting project
  - `surface_m2` (numeric, nullable) - surface area in m2
  - `message` (text, nullable) - optional message
  - `created_at` (timestamp)
2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT to `anon, authenticated` so the public quote form can save requests.
- INSERT-only, anon-writable: the public submits, nobody reads through the Data API.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  city text NOT NULL,
  project_type text NOT NULL,
  surface_m2 numeric,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests" ON quote_requests
FOR INSERT TO anon, authenticated
WITH CHECK (true);
