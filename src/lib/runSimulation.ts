"use server";
import { openai } from "./openai";

export async function runSimulation(
	code: string,
): Promise<{ output: string; data: { x: number; y: number }[] }> {
	const res = await openai.chat.completions.create({
		model: "gpt-4",
		messages: [
			{
				role: "system",
				content:
					"You are a matlab code runner. You are given a code snippet and you need to give me an estimate of the output of the code.",
			},
			{
				role: "user",
				content: code,
			},
		],
		temperature: 0.7,
	});
	const result = res.choices[0]?.message.content ?? "Unable to run the code";

	return {
		output: result,
		data: [
			{ x: 1, y: 1 },
			{ x: 2, y: 2 },
			{ x: 3, y: 3 },
			{ x: 4, y: 4 },
			{ x: 5, y: 5 },
		],
	};
}
