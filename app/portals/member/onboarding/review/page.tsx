export default function ReviewPage() {
	return(
		<main className="max-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/member/onboarding/dependants">
					← Back to dependants
				</a>
				
				<p className="mt-6 text-sm font-semibold">STEP 5 OF 5</p>
				<h1 className="mt-2 text-3xl font-semibold">Review your details</h1>
				<p className="mt-2">
					Check each section before submitting your application.
				</p>
			</header>
			
			<section className="space-y-4">
				<article className="rounded-xl border p-5">
					<h2 className="font-semibold">Personal details</h2>
					<p className="mt-2 text-sm">Detils will apear here</p>
					<a href="/portals/member/onboarding" className="mt-3 inline-block text-sm"> Edit personal detials
					</a>
				</article>
				
				<article className="rounded-xl border p-5">
					<h2 className="font-semibold"></h2>
					<p className="mt-2 text-sm">package selection will apear here</p>
					<a href="/portals/member/onboarding/package"
						className="mt-3 inline-block text-sm"
					> Edit package
					</a>
				</article>
				
				<article className="rounded-xl borderp-5">
					<h2 className="font-semibold">Dependants</h2>
					<p className="mt-2 text-sm">Dependants will apear here</p>
					<a href="/portals/member/onboarding/dependants" className="mt-3 inline-block text-sm" >
						Edit dependants
					</a>
				</article>
			</section>
			<button type="button" className="rounded-lg border px-4 py-2">
				Submit application
			</button>
		</main>
					
	);
}