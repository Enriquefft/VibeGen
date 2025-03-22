import { text, timestamp, boolean, varchar } from "drizzle-orm/pg-core";
import { z } from "zod";
import { schema } from "./schema";

export const roles = ["user", "admin"] as const;
export const roleSchema = z.enum(roles);
export type Role = z.infer<typeof roleSchema>;
const role = varchar("role", { length: 9 }).$type<Role>();

export const user = schema.table("user", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	emailVerified: boolean("email_verified").notNull(),
	image: text("image"),
	createdAt: timestamp("created_at").notNull(),
	updatedAt: timestamp("updated_at").notNull(),
	role,
});

export const session = schema.table("session", {
	id: text("id").primaryKey(),
	expiresAt: timestamp("expires_at").notNull(),
	token: text("token").notNull().unique(),
	createdAt: timestamp("created_at").notNull(),
	updatedAt: timestamp("updated_at").notNull(),
	ipAddress: text("ip_address"),
	userAgent: text("user_agent"),
	userId: text("user_id")
		.notNull()
		.references(() => user.id, { onDelete: "cascade" }),
});

export const account = schema.table("account", {
	id: text("id").primaryKey(),
	accountId: text("account_id").notNull(),
	providerId: text("provider_id").notNull(),
	userId: text("user_id")
		.notNull()
		.references(() => user.id, { onDelete: "cascade" }),
	accessToken: text("access_token"),
	refreshToken: text("refresh_token"),
	idToken: text("id_token"),
	accessTokenExpiresAt: timestamp("access_token_expires_at"),
	refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
	scope: text("scope"),
	password: text("password"),
	createdAt: timestamp("created_at").notNull(),
	updatedAt: timestamp("updated_at").notNull(),
});

export const verification = schema.table("verification", {
	id: text("id").primaryKey(),
	identifier: text("identifier").notNull(),
	value: text("value").notNull(),
	expiresAt: timestamp("expires_at").notNull(),
	createdAt: timestamp("created_at"),
	updatedAt: timestamp("updated_at"),
});

// === App-Specific Schema ===

export const project = schema.table("project", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	description: text("description"),
	createdBy: text("created_by").references(() => user.id),
	createdAt: timestamp("created_at").notNull(),
	updatedAt: timestamp("updated_at").notNull(),
});

export const member = schema.table("member", {
	id: text("id").primaryKey(),
	projectId: text("project_id")
		.notNull()
		.references(() => project.id, { onDelete: "cascade" }),
	userId: text("user_id")
		.notNull()
		.references(() => user.id, { onDelete: "cascade" }),
	role: text("role").notNull(), // e.g. "admin", "editor", "viewer"
	createdAt: timestamp("created_at").notNull(),
});

export const template = schema.table("template", {
	id: text("id").primaryKey(),
	title: text("title").notNull(),
	description: text("description"),
	code: text("code").notNull(),
	createdBy: text("created_by").references(() => user.id),
	createdAt: timestamp("created_at").notNull(),
});

export const simulation = schema.table("simulation", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	description: text("description"),
	code: text("code").notNull(),
	projectId: text("project_id").references(() => project.id),
	createdBy: text("created_by").references(() => user.id),
	result: text("result"), // e.g. JSON stringified output
	createdAt: timestamp("created_at").notNull(),
	updatedAt: timestamp("updated_at").notNull(),
});

export const simulationVersion = schema.table("simulation_version", {
	id: text("id").primaryKey(),
	simulationId: text("simulation_id")
		.notNull()
		.references(() => simulation.id, { onDelete: "cascade" }),
	code: text("code").notNull(),
	message: text("message"), // optional commit-like message
	createdBy: text("created_by").references(() => user.id),
	createdAt: timestamp("created_at").notNull(),
});
