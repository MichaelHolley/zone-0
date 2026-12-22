<script lang="ts">
	import PersonSimpleRunIcon from 'phosphor-svelte/lib/PersonSimpleRunIcon';
	import BicycleIcon from 'phosphor-svelte/lib/BicycleIcon';
	import BarbellIcon from 'phosphor-svelte/lib/BarbellIcon';
	import PersonSimpleHikeIcon from 'phosphor-svelte/lib/PersonSimpleHikeIcon';
	import PulseIcon from 'phosphor-svelte/lib/PulseIcon';
	import { SPORT_COLOR, SPORT_LABEL, type Sport } from '#lib/sport.js';

	let { sport, large = false }: { sport: Sport; large?: boolean } = $props();

	const icons = {
		running: PersonSimpleRunIcon,
		cycling: BicycleIcon,
		strength: BarbellIcon,
		walking: PersonSimpleHikeIcon,
		other: PulseIcon
	};
	const Icon = $derived(icons[sport]);
</script>

<span
	class={[
		'inline-flex shrink-0 items-center justify-center rounded-full text-white',
		large ? 'size-14' : 'size-9'
	]}
	style:background-color={SPORT_COLOR[sport]}
	title={SPORT_LABEL[sport]}
>
	<Icon size={large ? 30 : 18} weight="bold" />
</span>
