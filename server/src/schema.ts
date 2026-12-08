// Drizzle schema for the Sistema de Receitas Simples.
//
// recipes: one row per recipe in the system. Content fields (ingredients,
// steps, sources) are stored as JSON text because they are always read and
// rendered whole. `batch` is "base" for the original collection or a
// "YYYY-MM" month key for a monthly update batch. `image_blob_key` points
// at the recipe photo in ctx.blobs (bytes owned by this artifact).
//
// favorites: one row per recipe the user marked as favorite.

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const recipes = sqliteTable("recipes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category", { enum: ["sobremesa", "lanche"] }).notNull(),
  ingredientGroups: text("ingredient_groups").notNull(),
  steps: text("steps").notNull(),
  prepTime: text("prep_time").notNull(),
  extraTime: text("extra_time").notNull().default(""),
  yieldText: text("yield_text").notNull(),
  note: text("note").notNull().default(""),
  sources: text("sources").notNull(),
  batch: text("batch").notNull(),
  imageBlobKey: text("image_blob_key"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const favorites = sqliteTable("favorites", {
  recipeId: integer("recipe_id")
    .primaryKey()
    .references(() => recipes.id),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
