import { db } from "@/db";
import { template } from "@/db/schema";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default async function TemplateListPage() {
	const templates = await db
		.select()
		.from(template)
		.orderBy(template.createdAt);

	return (
		<div className="max-w-5xl mx-auto px-6 py-12">
			<h1 className="text-3xl font-bold mb-6">Simulation Templates</h1>

			<div className="grid gap-6 md:grid-cols-2">
				{templates.map((tpl) => (
					<Card key={tpl.id}>
						<CardContent className="p-4 space-y-2">
							<h2 className="text-xl font-semibold">{tpl.title}</h2>
							<p className="text-muted-foreground">{tpl.description}</p>
							<Link
								href={{
									pathname: "/simulation/new",
									query: { templateId: tpl.id },
								}}
								className="text-accent hover:underline text-sm font-medium"
							>
								Use this template →
							</Link>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
