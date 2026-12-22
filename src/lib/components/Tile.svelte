<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		label,
		value,
		positive = false,
		unit,
		detail,
		children,
		class: className
	}: {
		label: string;
		value: string;
		positive?: boolean;
		unit?: string;
		detail?: Snippet;
		children?: Snippet;
		class?: string;
	} = $props();
</script>

<article class={['flex flex-col rounded-slab bg-white p-5 md:p-6', className]}>
	<h3 class="text-[15px] font-semibold">{label}</h3>
	<p class="mt-3 flex flex-wrap items-baseline gap-x-1.5">
		<span
			class={['text-[2.125rem] leading-none font-cast tabular-nums', positive && 'text-good-vivid']}
		>
			{value}
		</span>
		{#if unit}<span class="text-sm font-medium text-ash">{unit}</span>{/if}
	</p>
	{#if detail}
		<div class="mt-2.5 text-[13px] leading-snug text-ash">{@render detail()}</div>
	{/if}
	{#if children}
		<div class="mt-auto pt-6">{@render children()}</div>
	{/if}
</article>
