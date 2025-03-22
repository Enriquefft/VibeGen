"use client";

import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import { runSimulation } from "@/lib/runSimulation";
import { useEffect, useState, useTransition } from "react";
import { generateSimulation } from "@/lib/generateSimulation";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSearchParams } from "next/navigation";
import { db } from "@/db";
import { saveSimulation } from "@/lib/saveSimulation";

export default function NewSimulationPage() {
	const searchParams = useSearchParams();
	const templateId = searchParams.get("templateId");

	const [result, setResult] = useState("");
	const [chartData, setChartData] = useState<
		{
			x: number;
			y: number;
		}[]
	>([]);

	useEffect(() => {
		if (templateId) {
			db.query.template
				.findFirst({
					where: (tpl, { eq }) => eq(tpl.id, templateId),
				})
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

	const [prompt, setPrompt] = useState("");
	const [code, setCode] = useState("");
	const [isPending, startTransition] = useTransition();

	return (
		<>
			<div className="max-w-3xl mx-auto px-4 py-10">
				<h1 className="text-3xl font-bold mb-4">Create a New Simulation</h1>
				<p className="text-muted-foreground mb-6">
					Describe your simulation idea in natural language. We’ll generate
					simulation code from your vibes.
				</p>

				<Textarea
					value={prompt}
					onChange={(e) => setPrompt(e.target.value)}
					rows={5}
					placeholder="e.g. simulate CRISPR off-target effects with mismatch threshold of 2"
					className="mb-4"
				/>
				<Button
					onClick={() =>
						startTransition(() => {
							generateSimulation(prompt).then(setCode);
						})
					}
					disabled={isPending || !prompt}
				>
					{isPending ? "Generating..." : "Generate Code"}
				</Button>

				{code && (
					<Card className="mt-8 p-4 whitespace-pre-wrap font-mono text-sm bg-muted">
						{code}
					</Card>
				)}
			</div>
			<div className="max-w-3xl mx-auto px-4 py-10">
				<h3 className="text-3xl font-bold mb-4">Create a New Simulation</h3>
				<p className="text-muted-foreground mb-6">
					Describe your simulation idea in natural language. We’ll generate
					simulation code from your vibes.
				</p>
				<Button
					onClick={() =>
						startTransition(() => {
							runSimulation(code).then((res) => {
								setResult(res.output);
								setChartData(res.data);
							});
						})
					}
					disabled={isPending || !code}
					className="mt-4"
				>
					{isPending ? "Running..." : "Run Simulation"}
				</Button>

				{result && (
					<div className="mt-6">
						<p className="mb-2 font-medium">{result}</p>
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
					</div>
				)}
				<Button
					onClick={() =>
						saveSimulation({
							name: "CRISPR Test",
							description: prompt,
							code,
							result,
						})
					}
					className="mt-4 bg-secondary"
				>
					Save Simulation
				</Button>
			</div>
		</>
	);
}
