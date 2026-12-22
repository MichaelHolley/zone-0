<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import { BENEFITS, type BenefitId, type Food, type Lang } from '#lib/food.js';

	let {
		food,
		lang,
		viewHref
	}: { food: Food; lang: Lang; viewHref: (view: BenefitId) => ResolvedPathname } = $props();
</script>

<ul class="space-y-1.5 text-[15px] leading-snug text-ash">
	{#each BENEFITS as { id, short } (id)}
		{@const benefit = food.benefits[id]}
		{#if benefit}
			<li>
				<a
					href={viewHref(id)}
					class="font-semibold text-ink underline decoration-line-strong underline-offset-3 hover:decoration-ink"
				>
					{short[lang]}
				</a>:
				<span class="text-ink">{benefit.nutrient[lang]}.</span>
				{benefit.why[lang]}
			</li>
		{/if}
	{/each}
</ul>
