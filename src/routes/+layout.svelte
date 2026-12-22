<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/Nav.svelte';

	let { children } = $props();

	const THEMES: Record<string, string> = { '/food': 'food-theme', '/login': 'login-theme' };
	const theme = $derived(THEMES[page.route.id ?? '']);
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{#if page.route.id !== '/login'}<Nav />{/if}
<main class={['mx-auto max-w-6xl px-4 pt-10 pb-20 md:px-8', theme]}>
	{@render children()}
</main>
