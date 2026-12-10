<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();

	let pending = $state(false);
</script>

<svelte:head><title>Sign in | zone-0</title></svelte:head>

<div class="mx-auto max-w-sm pt-[10vh]">
	<p class="text-5xl font-bold tracking-tight text-accent">zone-0</p>

	<h1 class="mt-12 text-[2rem] leading-tight font-bold tracking-tight">Sign in</h1>
	<p class="mt-1 leading-relaxed text-ash">Enter the shared password to open the dashboard.</p>

	<form
		method="POST"
		class="mt-8"
		use:enhance={() => {
			pending = true;
			return async ({ update }) => {
				await update();
				pending = false;
			};
		}}
	>
		<label for="password" class="text-sm font-semibold">Password</label>
		<input
			{@attach (node) => node.focus()}
			id="password"
			name="password"
			type="password"
			autocomplete="current-password"
			required
			aria-invalid={form?.incorrect}
			aria-describedby={form?.incorrect ? 'password-error' : undefined}
			class="mt-2 block w-full rounded-lg border border-line-strong px-4 py-3 text-base transition-colors hover:border-ink focus-visible:border-ink aria-invalid:border-red-600"
		/>
		{#if form?.incorrect}
			<p id="password-error" class="mt-2 text-sm text-red-600">
				That password is incorrect. Check it and try again.
			</p>
		{/if}

		<button
			disabled={pending}
			class="mt-6 w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-ink active:scale-[0.98] disabled:opacity-60"
		>
			{pending ? 'Signing in…' : 'Sign in'}
		</button>
	</form>
</div>
