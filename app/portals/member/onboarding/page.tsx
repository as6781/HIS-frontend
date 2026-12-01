const steps =[
	'personal details',
	'package',
	'SHA profile',
	'Dependants',
	'Review',
];

export default function MemberOnboardingPage() {
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<a href="/portals/member" className="text-sm">
					← Back to member home
				</a>
				
				<p className="mt-6 text-sm font-semibold">STEP 1 OF 5</p>
				<h1 className="mt-2 text-3xl font-semibold">Personal details</h1>
				<p className="mt-2">
					Enter the details to set up your membership.
				</p>
			</header>
			
			<ol
			  aria-label="Onboarding progress"
			  className="grid gap-2 sm:grid-cols-5"
			>
			  {steps.map((step, index) => (
				<li
				  key={step}
				  aria-current={index === 0 ? 'step' : undefined}
				  className={`rounded-lg border p-3 ${
					index === 0 ? 'border-brand text-brand' : ''
				  }`}
				>
				  <span className="mr-2">{index + 1}.</span>
				  {step}
				</li>
			  ))}
			</ol>	
			<section aria-labelledby="personal-details-heading" className="space-y-4 rounded-xl border p-5">
				<h2 id="personal-details-heading"className="text-xl font-semibold">
					your detials
				</h2>
				
				<div className="grid gap-4 sm:grid-cols-2">
					<label className="grid gap-2">
						Full name
						<input
						type="text"
						name="fullName"
						autoComplete="name"
						required
						className="rounded-lg border px-3 py-2"
						/>
					</label>
					
					<label className="grid gap-2">
						Date of birth
						<input
						type="date"
						name="dateOfBirth"
						required
						className="rounded-lg border px-3 py-2"
						/>
					</label>
					
					<label className="grid gap-2">
						National ID number
						<input
						type="text"
						inputMode="numeric"
						name="nationalId"
						required
						className="rounded-lg border px-3 py-2"
						/>
					</label>
				</div>
				
				<div className="grid gap-4 sm:grid-cols-2">
				  <label className="grid gap-2">
					National ID photo
					<input
					  type="file"
					  name="nationalIdPhoto"
					  accept="image/*"
					  className="rounded-lg border p-2"
					/>
				  </label>
				
					<label className="grid gap-2">
						passport-size photo
						<input
							type="file"
							name="passportPhoto"
							accept="image/*"
							className="rounded-lg border p-2"
						/>
					</label>		
				</div>
		
					
				<a href ="/portals/member/onboarding/package">
					Conntiune to package
				</a>
				
			</section>
						
					
		</main>
		
	);
}