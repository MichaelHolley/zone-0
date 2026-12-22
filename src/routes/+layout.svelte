<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/Nav.svelte';

	let { children } = $props();

	const onLogin = $derived(page.route.id === '/login');
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{#if !onLogin}<Nav />{/if}
<main class={['mx-auto max-w-6xl px-4 pt-10 pb-20 md:px-8', onLogin && 'login-theme']}>
	{@render children()}
</main>
