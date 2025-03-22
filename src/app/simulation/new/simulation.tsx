"use client";

import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import { useEffect, useState, useTransition } from "react";
import { runSimulation } from "@/lib/runSimulation";
import { generateSimulation } from "@/lib/generateSimulation";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSearchParams } from "next/navigation";
import { db } from "@/db";
import { saveSimulation } from "@/lib/saveSimulation";

export default function SimulationBuilder() {
	const searchParams = useSearchParams();
	const templateId = searchParams.get("templateId");

	const [prompt, setPrompt] = useState("");
	const [code, setCode] = useState("");
	const [result, setResult] = useState("");
	const [chartData, setChartData] = useState<{ x: number; y: number }[]>([]);
	const [isPending, startTransition] = useTransition();

	useEffect(() => {
		if (templateId) {
			db.query.template
				.findFirst({ where: (tpl, { eq }) => eq(tpl.id, templateId) })
				.then((tpl) => {
					if (tpl?.code) {
						setCode(tpl.code);
					}
					if (tpl?.description) {
						setPrompt(tpl.description);
					}
				});
		}
	}, [templateId]);

	return (
		<div className="max-w-3xl mx-auto space-y-10">
			<section>
				<h1 className="text-3xl font-bold mb-2">Create a New Simulation</h1>
				<p className="text-muted-foreground mb-4">
					Describe your simulation idea in natural language. We’ll generate
					simulation code from your vibes.
				</p>

				<Textarea
					value={prompt}
					onChange={(e) => setPrompt(e.target.value)}
					rows={4}
					placeholder="e.g. simulate CRISPR off-target effects with mismatch threshold of 2"
					className="mb-4"
				/>

				<div className="flex items-center gap-4">
					<Button
						onClick={() =>
							startTransition(() => generateSimulation(prompt).then(setCode))
						}
						disabled={isPending || !prompt}
					>
						{isPending ? "Generating..." : "Generate Code"}
					</Button>

					<Button
						onClick={() =>
							startTransition(() =>
								runSimulation(code).then((res) => {
									setResult(res.output);
									setChartData(res.data);
								}),
							)
						}
						disabled={isPending || !code}
						variant="outline"
					>
						{isPending ? "Running..." : "Run Simulation"}
					</Button>
				</div>

				{code && (
					<Card className="mt-6 p-4 whitespace-pre-wrap font-mono text-sm bg-muted border border-border">
						{code}
					</Card>
				)}
			</section>

			{result && (
				<section>
					<h2 className="text-xl font-semibold mb-2">Simulation Output</h2>
					<p className="text-muted-foreground mb-4">{result}</p>
					<ResponsiveContainer width="100%" height={300}>
						<LineChart data={chartData}>
							<XAxis dataKey="x" />
							<YAxis />
							<Tooltip />
							<Line
								type="monotone"
								dataKey="y"
								stroke="hsl(var(--primary))"
								strokeWidth={2}
								dot={false}
							/>
						</LineChart>
					</ResponsiveContainer>
				</section>
			)}

			{code && (
				<Button
					onClick={() =>
						saveSimulation({
							name: "CRISPR Test",
							description: prompt,
							code,
							result,
						})
					}
					className="bg-secondary mt-6"
				>
					Save Simulation
				</Button>
			)}
		</div>
	);
}
