export default function FacilityPage() {
	return(
		<main className="mx-auto max-w-5xl space-y-8 p-6">
			<header>
				<p className="text-sm font-semibold">FACILITY PORTAL</p>
				<h1 className="mt-2 text-3xl font-semibold">Member check-in</h1>
				<p className="mt-2">
					Check memembership status before care begins.
				</p>
			</header>
			
			<section
				aria-labelledby="member-serach-heading"
				className="space-y-4 rounded-xl border p-5"				
			>
			
				<h2 id="member-search-heading" className="text-xl font-semibold">
				Find Member
				</h2>
			
				<p className="text-sm">Search using Ziya ID or Phone number.</p>
			
				<div className="grid gap-3 sm:grid-cols-[1fr_auto]">
					<label className="grid gap-2">
						Ziya ID or phone number
						<input
							type="text"
							name="MemberSearch"
							placeholder="Enter a test ID or phone number"
							className="rounded-lg px-3 py-2"
						/>
					</label>
				
					<button type="button" className="self-end rounded-lg border px-4 py-2">
						Search member
					</button>
				</div>
			</section>
			
			<section className="rounded-xl border p-5">
				<h2 className="text-xl font-semibold">Biometric check-In</h2>
				<p className="mt-2 text-sm">
					Scanner status and check in results will apear here when connected.
				</p>
			</section>
		
			<section
				aria-labelledby="verification-heading"
				className="space-y-4 rounded-xl border-py"
			>
				<div className="text-sm font-semibold">PlaceHolder
					<dt className="text-sm">Membership</dt>
					<dd className="mt-1 font-medium">Sample: active</dd>
				</div>
				
				<dl className="grid gap-4 sm:grid-colls-2">
					<div>
						<dt className="text-sm">Membership</dt>
						<dd className="mt-1 font-medium">Sample: Individual</dd>
					</div>
					
					<div>
						<dt className="text-sm">Package</dt>
						<dd className="mt-1 font-medium">Sample:</dd>
					</div>
					
					<div>
						<dt className="text-sm">SHA status</dt>
						<dd className="mt-1 font-medium">Not connected</dd>
					</div>
					
					<div>
						<dt className="text-sm">Avilable limit</dt>
						<dd className="mt-1 font-medium">KES</dd>
					</div>
					
				</dl>
				
				<button type="button" className="rounded-lg border px-4 py-2">
					Continue to encounter
				</button>
			</section>
			
		</main>
		
			
	);
}