import { createdAtSchema } from "$lib/schemas"
import { relations } from "drizzle-orm"
import { boolean, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
import { createInsertSchema } from "drizzle-valibot"
import * as v from "valibot"

export const accessTypesEnum = pgEnum("access_type_enum", ["app", "feature", "entity"])
export const accessEnum = pgEnum("user_access_enum", ["create", "read", "update", "delete"])

export const accessTypes = pgTable('access_types', {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  label: text("label").notNull().unique(),
  accessType: accessTypesEnum("access_type").notNull()
});
export const accessTypesSchema = createInsertSchema(accessTypes, {
  createdAt: createdAtSchema()
})

export const usersAccess = pgTable('users_access', {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  accessTypeId: uuid("access_type_id").references(() => accessTypes.id).notNull(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  create: boolean("create").default(false),
  read: boolean("read").default(false),
  update: boolean("update").default(false),
  delete: boolean("delete").default(false),
})
export const usersAccessSchema = createInsertSchema(usersAccess, {
  createdAt: createdAtSchema(),
  create: v.optional(v.boolean(), false),
  read: v.optional(v.boolean(), false),
  update: v.optional(v.boolean(), false),
  delete: v.optional(v.boolean(), false),
})

export const accessTypesRelations = relations(accessTypes, ({ many }) => ({
  usersAccess: many(usersAccess)
}))

export const usersAccessRelations = relations(usersAccess, ({ one }) => ({
  accessTypes: one(accessTypes, { fields: [usersAccess.accessTypeId], references: [accessTypes.id] }),
  users: one(users, { fields: [usersAccess.userId], references: [users.id] })
}))

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull()
});

export const usersRelations = relations(users, ({ many }) => ({
  usersAccess: many(usersAccess)
}))

export type User = typeof users.$inferSelect;

export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),
  providerToken: text("provider_token").notNull(),
  refreshToken: text("refresh_token").notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export type Session = typeof sessions.$inferSelect;
