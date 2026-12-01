export default function PreAuthorizationPage() {
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/facility/encounters/new">← Back to encounter</a>
				<p className="mt-6 text-sm font-semibold">FACILITY PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">
					Request Pre-authorization
				</h1>
				<p className="mt-2">
					Send the planned care details to ziya for reiview.
				</p>
			</header>
			
			<section className="space-y-4 rounded-xl border p-5">
				<p className="rounded-lg border py-4 font-semibold">
					Planned care estimated at KES 10,000 or more needs approval before
					care proceeds.
				</p>
				
				<label className="grid max-w-md gap-2">
					Estimated total cost (KES)
					<input
						type="number"
						name="estimatedCost"
						min="10000"
						className=" rounded-lg border px-3 py-2"
					/>
				</label>
				
				<label className="grid max-w-md gap-2">
					Urgency
					<select name="urgency" defaultValue="" className="rounded-lg border px-3 py-2">
						<option value=""disabled>Select urgency</option>
						<option value="routine">Routine</option>
						<option value="urgent">Urgent</option>
						<option value="emargency">Emargency</option>
					</select>
				</label>
				
				<label className="grid gap-2">
					Clinical Summary
					<textarea
						name="clinicalSummary"
						rows={5}
						className="rounded-lg border px-3 py-2"
					/>
				</label>
				
				<button type="button" className="rouded-lg border px-4 py-2">
					Send for review
				</button>
			</section>
		</main>						
	);
}
