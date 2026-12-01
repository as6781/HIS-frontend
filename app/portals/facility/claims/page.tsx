const claims =[
	{refrence: 'DEMO-001', status: 'Submitted'},
	{refrence: 'DEMO-002', status:  'Under review'},
	{refrence: 'DEMO-003', status: 'Approved'},
	{refrence: 'DEMO-004', status: 'Settled'},
];

export default function ClaimsPage() {
	return (
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<p className="text-sm font-semibold">FACILITY PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">Claims & statements</h1>
				<p className="mt-2">Track claim progress and provider statements</p>
			</header>
			
			<section className="sapce-y-4 rounded-xl border p-5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h2 className="text-xl font-semibold">Recent claims</h2>
					<a href="/portals/facility/claims/new" className="rounded-lg border px-4 py-2">Submit a claim</a>
					
				</div>
				
				<p className="text-sm">DEMO</p>
				
				<ul className="divide-y">
					{claims.map((claim) => (
						
						<li
							key={claim.refrence}
							className="flex flex-wrap justify-between gap-2 py-4"
						>
						
							<span>{claim.refrence}</span>
							<span>{claim.status}</span>
							<span>KES -</span>
						</li>
					))}
				</ul>
			</section>
			
			<section className="rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Provider statements</h2>
				<p className="mt-2 text-sm">
					Statements will apear here
				</p>
			</section>
		</main>
	);
}