import { json } from "drizzle-orm/gel-core";
import { mysqlTable, primaryKey, unique, int, varchar, text } from "drizzle-orm/mysql-core"

export const users = mysqlTable('users', {
  id: int('id').primaryKey().autoincrement().notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  hrs: varchar('hrs', { length: 100 }).notNull(),
  friends: json('friends').$type<string[]>().notNull(),
  streak: int('streak').notNull(),
  requests: json('requests').$type<string[]>().notNull(),
  token: text('token').notNull()
},
(table) => [
	primaryKey({ columns: [table.id], name: "users_id"}),
	unique("users_email_unique").on(table.email),
]);
