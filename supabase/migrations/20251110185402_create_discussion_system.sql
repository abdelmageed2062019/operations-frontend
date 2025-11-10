/*
  # Create Discussion System with Mathematical Operations

  1. New Tables
    - `discussions`
      - `id` (uuid, primary key)
      - `content` (text) - The discussion content
      - `initial_value` (numeric) - Starting value for calculations
      - `created_at` (timestamptz)
      - `user_name` (text) - Simple username for demo
    
    - `replies`
      - `id` (uuid, primary key)
      - `discussion_id` (uuid, foreign key) - Links to parent discussion
      - `parent_reply_id` (uuid, nullable, foreign key) - For nested replies (tree structure)
      - `operation` (text) - Mathematical operation (+, -, *, /)
      - `value` (numeric) - Value to use in operation
      - `calculated_result` (numeric) - Result after applying operation
      - `user_name` (text) - Simple username for demo
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access for all users (demo purposes)
    - Public write access for all users (demo purposes)
    
  3. Notes
    - Tree structure: replies can have parent_reply_id to create nested threads
    - Each reply calculates result based on parent's result and its operation
    - Operations: + (add), - (subtract), * (multiply), / (divide)
*/

CREATE TABLE IF NOT EXISTS discussions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text NOT NULL,
  initial_value numeric NOT NULL DEFAULT 10,
  user_name text DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  discussion_id uuid NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
  parent_reply_id uuid REFERENCES replies(id) ON DELETE CASCADE,
  operation text NOT NULL CHECK (operation IN ('+', '-', '*', '/')),
  value numeric NOT NULL,
  calculated_result numeric NOT NULL,
  user_name text DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE replies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view discussions"
  ON discussions
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create discussions"
  ON discussions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view replies"
  ON replies
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can create replies"
  ON replies
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_replies_discussion_id ON replies(discussion_id);
CREATE INDEX IF NOT EXISTS idx_replies_parent_reply_id ON replies(parent_reply_id);