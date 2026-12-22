<script lang="ts">
	let { title, subtitle }: { title: string; subtitle: string } = $props();
</script>

<header
	class="-mt-10 mb-14 flex flex-col gap-5 pt-6 bleed-plate sm:flex-row-reverse sm:items-end sm:justify-between md:mb-20 md:pt-12"
>
	<p class="text-base font-semibold sm:pb-4">{subtitle}</p>
	<h1 class="title-standing text-[clamp(3.25rem,11vw,7.5rem)]">{title}</h1>
</header>
