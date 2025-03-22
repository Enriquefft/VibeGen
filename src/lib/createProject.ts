"use server";

import { db } from "@/db";
import { project, member } from "@/db/schema";
import { nanoid } from "nanoid";
import { auth } from "@/auth";
import { headers } from "next/headers";

export async function createProject({
	name,
	description,
}: { name: string; description?: string }) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});
	if (!session) {
		throw new Error("Unauthorized");
	}

	const id = nanoid();
	await db.insert(project).values({
		id,
		name,
		description,
		createdBy: session.user.id,
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	await db.insert(member).values({
		id: nanoid(),
		projectId: id,
		userId: session.user.id,
		role: "admin",
		createdAt: new Date(),
	});
}
