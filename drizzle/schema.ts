import { mysqlTable, mysqlSchema, AnyMySqlColumn, primaryKey, unique, int, varchar, text } from "drizzle-orm/mysql-core"
import { sql } from "drizzle-orm"

export const users = mysqlTable("users", {
	id: int().autoincrement().notNull().primaryKey(),
	name: varchar({ length: 100 }).notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
	hrs: varchar({ length: 100 }).notNull(),
	friends: text().notNull()
},
(table) => [
	primaryKey({ columns: [table.id], name: "users_id"}),
	unique("users_email_unique").on(table.email),
]);
