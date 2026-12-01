export default function NewClaimPage() {
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/facility">← Back to facility portal</a>
				<p className="mt-6 text-sm font-semibold">FACILITY PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">Submit a claim</h1>
				<p className="mt-2">
					Add the services provided and declare any other coverage.
				</p>
			</header>
			
			<section className="space-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Claimed service</h2>
					
					<div className="grid gap-4 sm:grid-cols-3">
						<label className="grid gap-2 sm:col-span-3">
							Service
							<input
								type="text"
								name="service"
								className="rounded-lg border px-3 py-2"
							/>
						</label>
						
						<label className="grid gap-2">
							Quantity
							<input
								type="number"
								name="quantity"
								min="1"
								className="rounded-lg border px-3 py-2"
							/>
						</label>
						
						<label className="grid gap-2">
							Claimed unit price (KES)
							<input
								type="number"
								name="claimedUnitPrice"
								className="rounded-lg border px-3 py-2"
							/>
						</label>
						
						<div>
							<p className="text-sm">Contracted Tariff</p>
							<p className="mt-2">will appear when connected</p>
						</div>
					</div>
			
					<p className="text-sm">
						Price comparison will apear here after contracted tarrif
					</p>
			</section>
				
				<section className="sapce-y-4 rounded-xl border p-5">
					<h2 className="text-xl font-semibold">Other coverage</h2>
					
					<label className="grid max-2-md gap-2">
						Third-party coverage
						<select
							name="thirdPartyCoverage"
							defaultValue=""
							className="rounded-lg border px-3 py-2"
						>
						
							<option value="" disabled>Select Coverage</option>
							<option value="None">None</option>
							<option value="SHA">Sha</option>
							<option value="private-insurance">Private insurance</option>
						</select>
					</label>
				</section>
				
				<p className="font-semibold">Claime total:KES</p>
				
				<button type="button" className="rounded-lg border px-4 py-2">
					Submit Claim
				</button>
		</main>				
	);
}