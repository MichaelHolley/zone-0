<script lang="ts">
	import type { Snippet } from 'svelte';
	import WarningCircleIcon from 'phosphor-svelte/lib/WarningCircleIcon';
	import SportIcon from '#lib/components/SportIcon.svelte';
	import { errorMessage, isKeyError } from '#lib/errors.js';
	import type { Sport } from '#lib/sport.js';

	let {
		id,
		title,
		description,
		sport,
		skeletonHeight = 240,
		children,
		class: className
	}: {
		id?: string;
		title?: string;
		description?: string;
		sport?: Sport;
		skeletonHeight?: number;
		children: Snippet;
		class?: string;
	} = $props();

	function rethrowKeyError(error: unknown) {
		if (isKeyError(error)) throw error;
	}
</script>

<section {id} tabindex="-1" aria-label={id ? title : undefined} class={className}>
	{#if title}
		<header class="mb-6 flex items-center gap-4">
			{#if sport}<SportIcon {sport} large />{/if}
			<div>
				<h2 class={['leading-none font-cast', sport ? 'text-4xl md:text-5xl' : 'text-[1.75rem]']}>
					{title}
				</h2>
				{#if description}<p class="mt-2 text-[15px] text-ash">{description}</p>{/if}
			</div>
		</header>
	{/if}
	<svelte:boundary onerror={rethrowKeyError}>
		{@render children()}

		{#snippet pending()}
			<div
				class="animate-pulse rounded-slab bg-white motion-reduce:animate-none"
				style:height="{skeletonHeight}px"
			></div>
		{/snippet}

		{#snippet failed(error, reset)}
			<div class="flex items-start gap-3 rounded-slab border-l-4 border-bad bg-white p-5 text-sm">
				<WarningCircleIcon size={18} class="mt-0.5 shrink-0 text-bad" />
				<div>
					<p>Could not load this section. {errorMessage(error)}</p>
					<button
						type="button"
						onclick={reset}
						class="mt-2 font-semibold underline underline-offset-2 active:translate-y-px"
					>
						Try again
					</button>
				</div>
			</div>
		{/snippet}
	</svelte:boundary>
</section>
