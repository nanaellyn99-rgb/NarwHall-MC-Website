import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Ranks table
export const ranks = mysqlTable("ranks", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  features: text("features"), // JSON array of features
  price: int("price").notNull(), // Price in IDR
  icon: varchar("icon", { length: 500 }), // URL to icon/image
  displayOrder: int("displayOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Rank = typeof ranks.$inferSelect;
export type InsertRank = typeof ranks.$inferInsert;

// Gallery Categories table
export const galleryCategories = mysqlTable("gallery_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 500 }),
  displayOrder: int("displayOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type GalleryCategory = typeof galleryCategories.$inferSelect;
export type InsertGalleryCategory = typeof galleryCategories.$inferInsert;

// Gallery Members table
export const galleryMembers = mysqlTable("gallery_members", {
  id: int("id").autoincrement().primaryKey(),
  imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
  memberName: varchar("memberName", { length: 100 }),
  description: text("description"),
  categoryId: int("categoryId"),
  uploadedAt: timestamp("uploadedAt").defaultNow().notNull(),
  uploadedBy: int("uploadedBy"),
});

export type GalleryMember = typeof galleryMembers.$inferSelect;
export type InsertGalleryMember = typeof galleryMembers.$inferInsert;

// Top Up Packages table
export const topupPackages = mysqlTable("topup_packages", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  points: int("points").notNull(),
  price: int("price").notNull(), // Price in IDR
  description: text("description"),
  displayOrder: int("displayOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TopupPackage = typeof topupPackages.$inferSelect;
export type InsertTopupPackage = typeof topupPackages.$inferInsert;

// Server Configuration table
export const serverConfig = mysqlTable("server_config", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ServerConfig = typeof serverConfig.$inferSelect;
export type InsertServerConfig = typeof serverConfig.$inferInsert;