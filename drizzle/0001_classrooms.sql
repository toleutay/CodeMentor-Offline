CREATE TABLE IF NOT EXISTS classrooms (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  invite_hash TEXT UNIQUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS classroom_members (
  classroom_id TEXT NOT NULL REFERENCES classrooms(id),
  member_hash TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (classroom_id, member_hash)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS classroom_assignments (
  classroom_id TEXT NOT NULL REFERENCES classrooms(id),
  task_id INTEGER NOT NULL CHECK (task_id BETWEEN 0 AND 25),
  assigned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (classroom_id, task_id)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS classroom_completions (
  classroom_id TEXT NOT NULL,
  member_hash TEXT NOT NULL,
  task_id INTEGER NOT NULL,
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (classroom_id, member_hash, task_id),
  FOREIGN KEY (classroom_id, member_hash) REFERENCES classroom_members(classroom_id, member_hash),
  FOREIGN KEY (classroom_id, task_id) REFERENCES classroom_assignments(classroom_id, task_id)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS classroom_completion_by_task ON classroom_completions(classroom_id, task_id);
