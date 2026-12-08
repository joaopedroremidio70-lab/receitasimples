DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE recipes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  ingredient_groups TEXT NOT NULL,
  steps TEXT NOT NULL,
  prep_time TEXT NOT NULL,
  extra_time TEXT NOT NULL DEFAULT '',
  yield_text TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  sources TEXT NOT NULL,
  batch TEXT NOT NULL,
  image_blob_key TEXT,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE favorites (
  recipe_id INTEGER PRIMARY KEY REFERENCES recipes(id),
  created_at INTEGER NOT NULL
);
