import { createdAtSchema } from "$lib/schemas"
import { relations } from "drizzle-orm"
import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"
import { createInsertSchema } from "drizzle-valibot"

export const groupTypeEnum = pgEnum("group_type_enum", ["housing-supportive", "housing-affordable", "shelters", "app", "staff-role"])
export const groupPermissionsEnum = pgEnum("group_permissions_enum", ["create", "read", "update", "delete"])

export const groups = pgTable('groups', {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  label: text("label").notNull().unique(),
  groupType: groupTypeEnum("group_type").notNull()
});
export const groupsSchema = createInsertSchema(groups, {
  createdAt: createdAtSchema()
})

export const groupUsers = pgTable('group_users', {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  groupId: uuid("group_id").references(() => groups.id).notNull(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  role: text("role").notNull()
})
export const groupUsersSchema = createInsertSchema(groupUsers, {
  createdAt: createdAtSchema()
})

export const groupsRelations = relations(groups, ({ many }) => ({
  groupUsers: many(groupUsers)
}))

export const groupUsersRelations = relations(groupUsers, ({ one }) => ({
  groups: one(groups, { fields: [groupUsers.groupId], references: [groups.id] }),
  users: one(users, { fields: [groupUsers.userId], references: [users.id] })
}))

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull()
});

export type User = typeof users.$inferSelect;

export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),
  providerToken: text("provider_token").notNull(),
  refreshToken: text("refresh_token").notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export type Session = typeof sessions.$inferSelect;
