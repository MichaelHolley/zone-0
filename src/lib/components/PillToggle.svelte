<script lang="ts" generics="T extends string">
	import type { Component } from 'svelte';
	import type { IconComponentProps } from 'phosphor-svelte';

	let {
		options,
		value = $bindable(),
		label,
		icon,
		ariaLabel
	}: {
		options: readonly T[];
		value: T;
		label: (option: T) => string;
		icon?: (option: T) => Component<IconComponentProps> | undefined;
		ariaLabel: string;
	} = $props();
</script>

<div role="group" aria-label={ariaLabel} class="flex flex-wrap gap-2">
	{#each options as option (option)}
		{@const Icon = icon?.(option)}
		<button
			type="button"
			aria-pressed={value === option}
			onclick={() => (value = option)}
			class={[
				'inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-colors active:scale-[0.97]',
				value === option
					? 'border-ink bg-ink text-white'
					: 'border-line-strong text-ink hover:border-ink'
			]}
		>
			{#if Icon}<Icon size={14} weight="fill" />{/if}
			{label(option)}
		</button>
	{/each}
</div>
