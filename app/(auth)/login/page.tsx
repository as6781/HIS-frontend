'use client';

import type { FormEvent } from 'react';

export default function LoginPage() {
	function handleSubmit(event: FormEvent<HTMLFormElement>){
		event.preventDefault();
		
}

	return(
		<main className="mx-auto max-w-md px-6 py-16">
			<h1 className="mb-6 text-3xl font-semibold">sign in</h1>
		
		<form onSubmit={handleSubmit} className="grid gap-4">
			<label className="grid gap-2">
				Email
				<input
					type="email"
					name="email"
					autoComplete="email"
					required
					className="rounded-lb border px-3 py-2"
					/>
			</label>
		
			<label className="grid gap-2">
				password
				<input
					type="password"
					name="password"
					autoComplete="current-password"
					required
					className="rounded-lg border px-3 py-2"
					/>
			</label>
		
			<button type="submit" className="rounded-lg border px-4 py-2">
				sign in
			</button>
		
			<a href="/recover">Forgot your password?</a>
		</form>
		</main>

	);
}