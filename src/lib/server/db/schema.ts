import { mysqlTable, int, varchar, json, text, boolean } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement().notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  hrs: varchar('hrs', { length: 100 }).notNull(),
  friends: json('friends').$type<string[]>().notNull(),
  streak: int('streak').notNull(),
  requests: json('requests').$type<string[]>().notNull(),
  token: text('token').notNull(),
  is_admin: boolean('is_admin').notNull()
});

