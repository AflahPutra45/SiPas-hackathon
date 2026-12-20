import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
export const spaces=sqliteTable('spaces',{id:text('id').primaryKey(),version:integer('version').notNull(),data:text('data').notNull()})
export const sessions=sqliteTable('sessions',{id:text('id').primaryKey(),space:text('space').notNull().references(()=>spaces.id),role:text('role').notNull(),expires:integer('expires').notNull()})
