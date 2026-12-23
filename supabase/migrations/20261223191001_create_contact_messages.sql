/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) - sender's name from the portfolio contact form
  - `email` (text, not null) - sender's email address
  - `subject` (text, not null) - message subject line
  - `message` (text, not null) - message body
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon, authenticated` only (visitors may submit; no reading through the public API).
- Add an INSERT-only policy with validation on required fields.
3. Notes
- No sign-in exists in this app, so policies target `anon, authenticated`.
- No SELECT grant: visitors can only send messages, never read stored ones.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;

CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(subject) BETWEEN 2 AND 200
  AND char_length(message) BETWEEN 10 AND 5000
);
