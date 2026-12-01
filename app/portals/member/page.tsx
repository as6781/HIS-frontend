export default function MemberPage() {
	return(
		<main className="mx-auto max-w-5xl space-y-6 p-6">
			
			<header>
				<p className="text-sm font-semibold">MEMBER PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">
					your membership
				</h1>
				<p className="mt-2">
					view your plan, SHA status, and account details.
				</p>
			</header>
			
			<section className="grid gap-4 md:grid-cols-2">
				<article className="rounded-xl border p-5">
					<h2 className="text-lg font-semibold">Dependants</h2>
					<p className="mt-2 text-sm">
						Dependant details will appear here.
					</p>
				</article>
				
				<article className="rounded-xl border p-5">
					<h2 className="text-lg font-semibold">Recent payments</h2>
					<p className="mt-2 text-sm">
						Payment history will appear here.
					</p>
				</article>
			</section>
			
			
			<section
				aria-label="membership summary"
				className="grid gap-4 md:grid-cols-3"
			>
				<article className="rounded-xl border p-5">
					<h2 className="text-sm font-medium">Package</h2>
					<p className="mt-3 text-xl font-semibold">Not set</p>
					<p className="mt-1 text-sm">your selected membership package</p>
				</article>
				
				<article className="rounded-xl border p-5">
					<h2 className="text-sm font-medium">Sha status</h2>
					<p className="mt-3 text-xl font-semibold">not connected</p>
					<p className="mt-1 text-sm">your SHA status will appear here</p>
				</article>
				
				<article className="rounded-xl border p-5">
					<h2 className="text-sm font-medium">Amount due</h2>
					<p className="mt-3 text-xl font-semibold">KES</p>
					<p className="mt-1 text-sm">subscription and debt installment</p>
				</article>
			</section>
		</main>	
	);
}