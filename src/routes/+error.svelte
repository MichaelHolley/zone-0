<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import KeyIcon from 'phosphor-svelte/lib/KeyIcon';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';
	import { errorMessage, isKeyError } from '#lib/errors.js';

	const keyError = $derived(isKeyError(page.error));
</script>

<svelte:head><title>{keyError ? 'API key rejected' : 'Error'} | zone-0</title></svelte:head>

<div class="max-w-xl pt-8">
	{#if keyError}
		<KeyIcon size={28} class="text-ink" />
		<h1 class="mt-5 text-4xl leading-none font-cast text-balance">Garmin rejected your API key</h1>
		<p class="mt-3 leading-relaxed text-ash">
			The key in <code class="text-sm">GARMIN_API_KEY</code> is invalid or has expired. Create a new key
			in Garmin Connect, update your environment and restart the server.
		</p>
		<a
			href="https://connect.garmin.com/app/settings/personalApiToken"
			target="_blank"
			rel="noreferrer"
			class="mt-6 inline-flex items-center rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-ink/85 active:scale-[0.98]"
		>
			Open Garmin API keys
		</a>
	{:else}
		<WarningCircleIcon size={28} class="text-bad" />
		<h1 class="mt-5 text-4xl leading-none font-cast text-balance">
			{page.status === 404 ? 'Page not found' : 'Something went wrong'}
		</h1>
		<p class="mt-3 leading-relaxed text-ash">{errorMessage(page.error)}</p>
		<a
			href={resolve('/')}
			class="mt-6 inline-block font-semibold text-ink underline underline-offset-2"
		>
			Back to Pulse
		</a>
	{/if}
</div>
