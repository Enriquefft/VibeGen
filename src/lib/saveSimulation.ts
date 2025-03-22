"use server";

import { db } from "@/db";
import { simulation, simulationVersion } from "@/db/schema";
import { auth } from "@/auth";
import { nanoid } from "nanoid";
import { headers } from "next/headers";

export async function saveSimulation({
	name,
	description,
	code,
	result,
}: {
	name: string;
	description: string;
	code: string;
	result?: string;
}) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});
	if (!session) {
		throw new Error("Unauthorized");
	}

	const newSim = await db
		.insert(simulation)
		.values({
			id: nanoid(),
			name,
			description,
			code,
			result: result ?? "",
			createdBy: session.user.id,
			createdAt: new Date(),
			updatedAt: new Date(),
		})
		.returning();

	if (!newSim[0]?.id) {
		throw new Error("Failed to create simulation");
	}

	await db.insert(simulationVersion).values({
		id: nanoid(),
		simulationId: newSim[0].id,
		code,
		message: "Edited params for CRISPR sim",
		createdBy: session.user.id,
		createdAt: new Date(),
	});
}
