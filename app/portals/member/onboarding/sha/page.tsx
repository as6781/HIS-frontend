export default function ShaProffilePage(){
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/member/onboarding/package">
					← Back to package
				</a>
				
				<p className="mt-6 text-sm font-semibold">STEP 3 OF 5</p>
				<h1 className="mt-2 text-3xl font-semibold"></h1>
				<p className="mt-2">
					Add your SHA registration number and review your billing summary.
				</p>
			</header>
			
			<section className="space-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-semibold"> Registration details</h2>
				
				<label className="grid max-w-md gap-2">
					SHA registration number
					<input
						type="text"
						name="ShaRegistrationNumber"
						className="rounded-lg border px-3 py-2"
					/>
				</label>
				
				
				<p className="text-sm">
					SHA satuts here when system is connected
				</p>
			</section>
			
			<section className=" space-y-4 rounded-xl border p-5">
				<h2 className="text-xl font-smeibold">monthly billing summary</h2>
				<p>Base subscription: KES-</p>
				<p>Base recovery installement: KES -</p>
				<p className="font-semibold">Monthly due: KES-</p>
				<p className="text-sm">
					Monthly due is the best subsscription plus any debt recovery installments
				</p>
			</section>
		</main>
						
	);
}