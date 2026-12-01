'use client';

import { useState, type FormeEvent } from 'react';

export default function RecoverPage() {
	const [ submited, setSubmitted] = useState(false);
	
	function handleSubmit(event: FormEvent<HTMLFormElement>){
		event.preventDefault();
		setSubmitted(true);
		
}
	return (
		<main className="mx-auto max-w-md px-6 py-16">
			<h1 className="mb-3 text-3xl font-semibold">Recover your account</h1>
			<p className="mb-6">Enter your email to request recovery instructions.</p>
			
			{submited ? (
				<p role="status">
					If an account exists for that emaik, recovery instructions will be sent.
				</p>
				
			) : (
				<form onSubmit={handleSubmit} className="grid gap-4">
					<label className="grid gap-2">
						Email
						<input
							type="email"
							name="email"
							autocomplete="email"
							required
							className="rounded-lg border px-3 py-2"
						/>
					</label>
					
					<button type="submit" className="rounded-lg border px-4 py-2">
						Request recovery
					</button>
				</form>
			)}
			< a href="/login" className="mt-6 inline-block">
				Back to sign in
			</a>
		</main>
		);
	}