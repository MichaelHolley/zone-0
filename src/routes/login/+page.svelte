<script lang="ts">
	import Logo from '#lib/components/Logo.svelte';
	import { enhance } from '$app/forms';

	let { form } = $props();

	let pending = $state(false);
</script>

<svelte:head><title>Sign in | zone-0</title></svelte:head>

<div class="mx-auto max-w-sm pt-[10vh]">
	<p class="text-[4rem] leading-none"><Logo /></p>

	<h1 class="mt-16 text-2xl leading-none font-cast">Sign in</h1>
	<p class="mt-3 leading-relaxed">Enter the shared password to open the dashboard.</p>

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
			class="mt-2 block w-full rounded-slab border-2 border-ink bg-white px-4 py-3 text-base aria-invalid:border-bad"
		/>
		{#if form?.incorrect}
			<p id="password-error" class="mt-2 text-sm font-semibold text-bad">
				That password is incorrect. Check it and try again.
			</p>
		{/if}

		<button
			disabled={pending}
			class="mt-6 w-full rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-ink/85 active:scale-[0.98] disabled:opacity-60"
		>
			{pending ? 'Signing in…' : 'Sign in'}
		</button>
	</form>
</div>
