<script lang="ts">
	import './layout.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/Nav.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{#if page.url.pathname !== resolve('/login')}<Nav />{/if}
<main class="mx-auto max-w-6xl px-4 pt-10 pb-20 md:px-8">
	{@render children()}
</main>
