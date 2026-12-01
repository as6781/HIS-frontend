export default function DependantsPage(){
	return(
		<main className="mx-auto max-w-5xl sapce-y-8 p-6">
			<header>
				<a href="/portals/member/onboarding/sha">← Back to SHA profile</a>
				<p className="mt-6 text-sm font-semibold">STEP 4 OF 5</p>
				<h1 className="mt-2 text-3xl font-semibold">Dependants</h1>
				<p className="mt-2">Add eligible dependants to your memmbership.</p>
			</header>
			
			<section className="rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Current dependants</h2>
				<p className="mt-2 text-sm">No dependants added in this draft</p>
			</section>
			
			<section className="sapce-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Add a dependat</h2>
				
				<div className="grid gap-4 sm:grid-cols-2">
					<label className="grid gap-2">
						Full name
					<input type="text" name="fullName" className="rounded-lg border px-3 py-2"/>
					</label>
					
					<label className="grid gap-2">
						Relationship
						<input type="text" name="relationship" className="rounded-lg border px-3 py-2"/>
					</label>
					
					<label className="grid gap-2">
						Date of birth
						<input type="date" name="dateOfBirth" className="rounded-lg border px-3 py-2"/>
					</label>
					
					<label className="grid gap-2">
						Supporting document
						<input type="file" name="supportingDocument" accept="images/*,.pdf" className="rounded-lg border p-2"
						/>
					</label>
				</div>
				
				<button type="button" className="rounded-lg border px-4 py-2">
					Add dependant
				</button>
			</section>
		</main>
					
					
	);
}