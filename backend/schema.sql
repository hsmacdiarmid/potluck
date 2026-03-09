-- Run this against your PostgreSQL database to create the schema

CREATE TABLE IF NOT EXISTS workspaces (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  slug       TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id             SERIAL PRIMARY KEY,
  workspace_id   INTEGER REFERENCES workspaces(id),
  email          TEXT UNIQUE NOT NULL,
  password_hash  TEXT NOT NULL,
  name           TEXT,
  created_at     TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS updates (
  id             SERIAL PRIMARY KEY,
  workspace_id   INTEGER REFERENCES workspaces(id),
  sender_name    TEXT,
  sender_email   TEXT,
  subject        TEXT,
  raw_body       TEXT,
  project        TEXT,
  status         TEXT,
  owner          TEXT,
  notes          TEXT,
  priority       TEXT,
  is_structured  BOOLEAN DEFAULT false,
  created_at     TIMESTAMP DEFAULT NOW()
);
