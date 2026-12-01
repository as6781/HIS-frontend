export default function packagePage(){
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/member/onboarding">
					← Back to personal details
				</a>
			<p className="mt-6 tex-sm font-semibold">STEP 2 OF 5</p>
			<h1 className="mt-2 text-3xl font-semibold">Choose your package</h1>
			<p className="mt-2">
				Select the package that fits your membership
			</p>
			</header>
			
			<fieldset className="grid gap-4 md:grid-cols-2">
				<legend className="mb-3 text-lg font-semibold">
					Available packages
				</legend>
			<label className="flex cursor-pointer gap-3 rounded-xl border p-5">
				<input type="radio" name="package" value="individual"/>
				<span>
					<span className="block font-semibold">Individual package</span>
					<span className="mt-1 block text-sm">
						For the primary member.
					</span>
				</span>
			</label>
			
			<label className="flex cursor-pointer gap-3 rounded-xl border p-5">
				<input  type="radio" name="package" value="family" />
				<span>
					<span className="block font-semibold">Family package</span>
					<span className="mt-1 block text-sm">
						For the primary member and eligible dependants.
					</span>
				</span>
			</label>
			</fieldset>
		</main>
	);
}