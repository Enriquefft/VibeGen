import { auth } from "@/auth";
import { db } from "@/db";
import { headers } from "next/headers";

export default async function DashboardPage() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});
	if (!session) {
		return null;
	}

	const simulations = await db.query.simulation.findMany({
		where: (sim, { eq }) => eq(sim.createdBy, session.user.id),
	});

	return (
		<div className="max-w-4xl mx-auto px-6 py-12">
			<h1 className="text-3xl font-bold mb-4">Your Simulations</h1>
			{simulations.length === 0 ? (
				<p className="text-muted-foreground">No simulations yet.</p>
			) : (
				<ul className="space-y-4">
					{simulations.map((sim) => (
						<li key={sim.id} className="border p-4 rounded-lg bg-muted">
							<div className="font-medium">{sim.name}</div>
							<div className="text-sm text-muted-foreground">
								{sim.description}
							</div>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
