import { Suspense } from "react";
import SimulationBuilder from "./simulation";

export default function NewSimulationPage() {
	return (
		<div className="min-h-screen bg-background text-foreground px-4 py-10">
			<Suspense
				fallback={
					<p className="text-center text-muted-foreground">
						Loading simulation builder...
					</p>
				}
			>
				<SimulationBuilder />
			</Suspense>
		</div>
	);
}
