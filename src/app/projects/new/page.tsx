"use client";

import { useState, useTransition } from "react";
import { createProject } from "@/lib/createProject";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewProjectPage() {
	const [name, setName] = useState("");
	const [desc, setDesc] = useState("");
	const [isPending, startTransition] = useTransition();

	return (
		<div className="max-w-xl mx-auto px-6 py-12">
			<h1 className="text-2xl font-bold mb-4">New Project</h1>

			<Input
				placeholder="Project Name"
				value={name}
				onChange={(e) => setName(e.target.value)}
				className="mb-2"
			/>
			<Input
				placeholder="Short Description"
				value={desc}
				onChange={(e) => setDesc(e.target.value)}
				className="mb-4"
			/>

			<Button
				onClick={() =>
					startTransition(() => createProject({ name, description: desc }))
				}
				disabled={!name || isPending}
			>
				{isPending ? "Creating..." : "Create Project"}
			</Button>
		</div>
	);
}
