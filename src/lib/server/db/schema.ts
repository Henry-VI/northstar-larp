import { mysqlTable, int, varchar, text, timestamp } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  comments: varchar('comments', { length: 100 }).notNull(),
  hrs: varchar('hrs', { length: 100 }).notNull(),
  friends: text('friends').notNull(),
});

