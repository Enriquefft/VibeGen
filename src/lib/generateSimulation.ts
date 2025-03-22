"use server";
import { openai } from "./openai";

export async function generateSimulation(prompt: string): Promise<string> {
	if (!prompt) {
		return "// Please enter a simulation description.";
	}

	const res = await openai.chat.completions.create({
		model: "gpt-4",
		messages: [
			{
				role: "system",
				content:
					"You are a simulation coding assistant. Generate MATLAB-like code based on prompts.",
			},
			{
				role: "user",
				content: prompt,
			},
		],
		temperature: 0.7,
	});

	return res.choices[0]?.message.content ?? "// No response generated.";
}
