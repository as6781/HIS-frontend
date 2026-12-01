export default function NewEncounterPage() {
	return(
		<main className="mx-auto max-w-5xl sapce-y-8 p-6">
			<header>
				<a href="/portals/facility">← Back to check in</a>
				<p className="mt-6 text-sm font-semibold">FACILITY PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">New encounter</h1>
				<p className="mt-2">Record the visit details and services provided.</p>
			</header>
			
			
			<section className="space-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Visit details </h2>
				
				<div className="grid gap-4 sm:grid-cols-2">
					<label className="grid gap-2">
						Visit date
						<input type="date" name="visitdate" className="rounded-lg border px-3 py-2"/>
					</label>
					
					<label className="grid gap-2">
						ICD-10 diagnosis code
						<input type="text" name="diagnosisCode" className="rounded-lg border px-3 py-2"/>
					</label>
					
					<label className="grid gap-2">
						Urgency
						<select name="urgency" defualtValue="" className="rounded-lg border px-3 py-2">
							<option value="" disabled>Select urgency</option>
							<option value="routine">Routine</option>
							<option value="urgent">Urgent</option>
							<option value="emargency">Emargency</option>
						</select>
					</label>
					
					<label className="grid gap-2 sm:col-span-2">
						Clinical summary
						<textarea
							name="clinicalSummary"
							rows={4}
							className="rounded-lg border px-3 py-2"
						/>
					</label>
				</div>
			</section>
			
			<section className="space-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Services Provided</h2>
				
				<div className="grid gap-4 sm:grid-cols-3">
					<lable className="grid gap-2">
						Quantitty
						<input type="number" name="quantity" min="1" className="rounded-lg border px-3 py-2"/>
					</lable>
					
					<label className="grid gap-2">
						Unit cost (KES)
						<input type="number" name="unitCost" min="0" className="rounded-lg border px-3 py-2"/>
					</label>
				</div>
				
				<p className="font-semibold">Estimate total: KES-</p>
				<p className="text-sm">
					Planned care estimated 10,000 or more needs pre-authorization
					before care proceeds.
				</p>
			</section>
			
			<button type="button" className="rounded-lg border px-4 py-2">
				Save draft
			</button>
		</main>
		
	);
}