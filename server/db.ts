import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, ranks, galleryMembers, galleryCategories, topupPackages, serverConfig, InsertRank, InsertGalleryMember, InsertGalleryCategory, InsertTopupPackage } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Rank queries
export async function getAllRanks() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(ranks).orderBy(ranks.displayOrder);
}

export async function getRankById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(ranks).where(eq(ranks.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createRank(data: InsertRank) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(ranks).values(data);
  return result;
}

export async function updateRank(id: number, data: Partial<InsertRank>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(ranks).set(data).where(eq(ranks.id, id));
}

export async function deleteRank(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(ranks).where(eq(ranks.id, id));
}

// Gallery queries
export async function getAllGalleryMembers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(galleryMembers).orderBy(galleryMembers.uploadedAt);
}

export async function createGalleryMember(data: InsertGalleryMember) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(galleryMembers).values(data);
  return result;
}

export async function deleteGalleryMember(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(galleryMembers).where(eq(galleryMembers.id, id));
}

// Gallery Category queries
export async function getAllGalleryCategories() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(galleryCategories).orderBy(galleryCategories.displayOrder);
}

export async function createGalleryCategory(data: InsertGalleryCategory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(galleryCategories).values(data);
  return result;
}

export async function getGalleryMembersByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(galleryMembers).where(eq(galleryMembers.categoryId, categoryId)).orderBy(galleryMembers.uploadedAt);
}

// Top Up Package queries
export async function getAllTopupPackages() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(topupPackages).orderBy(topupPackages.displayOrder);
}

export async function getTopupPackageById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(topupPackages).where(eq(topupPackages.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createTopupPackage(data: InsertTopupPackage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(topupPackages).values(data);
  return result;
}

export async function updateTopupPackage(id: number, data: Partial<InsertTopupPackage>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(topupPackages).set(data).where(eq(topupPackages.id, id));
}

export async function deleteTopupPackage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(topupPackages).where(eq(topupPackages.id, id));
}

// Server Config queries
export async function getServerConfig(key: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(serverConfig).where(eq(serverConfig.key, key)).limit(1);
  return result.length > 0 ? result[0].value : undefined;
}

export async function setServerConfig(key: string, value: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(serverConfig).where(eq(serverConfig.key, key)).limit(1);
  if (existing.length > 0) {
    return db.update(serverConfig).set({ value }).where(eq(serverConfig.key, key));
  } else {
    return db.insert(serverConfig).values({ key, value });
  }
}
