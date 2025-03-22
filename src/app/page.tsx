export default function LandingPage() {
	return (
		<div className="min-h-screen bg-background text-foreground">
			<header className="flex justify-between items-center px-6 py-4 border-b border-border">
				<h1 className="text-2xl font-bold">VibeGen</h1>
				<a
					href="/login"
					className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition"
				>
					Sign In
				</a>
			</header>

			<main className="px-6 py-20 text-center max-w-3xl mx-auto">
				<h2 className="text-4xl font-bold leading-tight mb-4">
					Natural Language Simulation Platform
				</h2>
				<p className="text-lg text-muted-foreground mb-8">
					VibeGen helps scientists, students, and entrepreneurs create powerful
					biological simulations using simple, intuitive language. No MATLAB. No
					setup. Just vibes.
				</p>

				<a
					href="/login"
					className="bg-accent text-accent-foreground px-6 py-3 rounded-2xl font-medium text-lg shadow hover:brightness-110 transition"
				>
					Start Simulating
				</a>
			</main>

			<section className="bg-muted py-16 px-6">
				<div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
					<div>
						<h3 className="text-xl font-semibold mb-2">
							🧠 AI-Powered Vibe Coding
						</h3>
						<p className="text-muted-foreground">
							Turn natural language into simulation-ready code. Fine-tune
							parameters, get live suggestions, and iterate fast.
						</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold mb-2">
							⚡ Templates & Wizards
						</h3>
						<p className="text-muted-foreground">
							Use pre-built models for gene networks, CRISPR targeting, and
							more. Customize with zero coding.
						</p>
					</div>
					<div>
						<h3 className="text-xl font-semibold mb-2">
							👥 Team Collaboration
						</h3>
						<p className="text-muted-foreground">
							Work in real-time, manage version history, and share results.
							Designed for research teams and solo creators alike.
						</p>
					</div>
				</div>
			</section>

			<footer className="text-center py-10 text-sm text-muted-foreground border-t border-border">
				© 2025 VibeGen. Built for simulation dreamers.
			</footer>
		</div>
	);
}
