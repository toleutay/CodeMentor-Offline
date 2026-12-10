CREATE TABLE cloud_drafts (
  owner_hash TEXT NOT NULL,
  task_id INTEGER NOT NULL CHECK(task_id BETWEEN 0 AND 25),
  code TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (owner_hash, task_id)
);
