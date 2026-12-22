<script lang="ts">
	import type { ResolvedPathname } from '$app/types';
	import {
		countGoals,
		coverGoals,
		GOALS,
		type BenefitId,
		type Food,
		type Lang
	} from '#lib/food.js';
	import FoodDetails from './FoodDetails.svelte';

	let {
		foods,
		lang,
		viewHref
	}: { foods: Food[]; lang: Lang; viewHref: (view: BenefitId) => ResolvedPathname } = $props();

	const copy = {
		en: {
			coverBefore: '',
			coverAfter: ' cover all eight goals',
			lead: 'These foods each help with two goals or more. Select one to see how.',
			food: 'Food'
		},
		de: {
			coverBefore: 'Alle acht Ziele abgedeckt: ',
			coverAfter: '',
			lead: 'Diese Lebensmittel helfen jeweils bei mindestens zwei Zielen. Wähle eines aus, um zu sehen, wie.',
			food: 'Lebensmittel'
		}
	};
	const t = $derived(copy[lang]);

	const picks = $derived(coverGoals(foods));
	const rows = $derived([
		...picks,
		...foods
			.filter((food) => countGoals(food) > 1 && !picks.includes(food))
			.sort((a, b) => countGoals(b) - countGoals(a))
	]);

	const pickNames = $derived(
		new Intl.ListFormat(lang === 'en' ? 'en-GB' : 'de').format(
			picks.map(({ name }, i) => (i && lang === 'en' ? name.en.toLowerCase() : name[lang]))
		)
	);

	let openFood = $state<string>();
</script>

<h2 class="max-w-[24ch] text-[1.75rem] leading-tight font-cast text-balance md:text-4xl">
	{t.coverBefore}<span class="bg-plate box-decoration-clone px-1.5">{pickNames}</span>{t.coverAfter}
</h2>
<p class="mt-1.5 text-[15px] text-pretty text-ash">{t.lead}</p>

<div class="mt-5 rounded-slab bg-white px-3 pt-4 md:px-6">
	<table class="w-full table-fixed border-collapse">
		<thead>
			<tr>
				<th scope="col" class="w-[38%] sm:w-[30%]"><span class="sr-only">{t.food}</span></th>
				{#each GOALS as goal (goal.id)}
					<th scope="col" class="h-20 pb-2 align-bottom text-[13px] font-semibold md:h-auto">
						<a
							href={viewHref(goal.id)}
							class="inline-block rotate-180 px-1 py-0.5 text-ash [writing-mode:vertical-rl] hover:text-ink md:rotate-0 md:[writing-mode:horizontal-tb]"
						>
							{goal.short[lang]}
						</a>
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as food (food.name.en)}
				{@const open = openFood === food.name.en}
				{@const pick = picks.includes(food)}
				<tr class="relative border-t border-line transition-colors hover:bg-mist">
					<th scope="row" class="text-left font-semibold">
						<button
							type="button"
							aria-expanded={open}
							onclick={() => (openFood = open ? undefined : food.name.en)}
							class="min-h-11 w-full py-2 text-left text-[15px] leading-tight hyphens-auto after:absolute after:inset-0 focus-visible:-outline-offset-2"
						>
							{food.name[lang]}
						</button>
					</th>
					{#each GOALS as goal (goal.id)}
						{@const benefit = food.benefits[goal.id]}
						<td class="text-center">
							{#if benefit}
								<span
									class={[
										'mx-auto block size-4 rounded-full',
										pick ? 'border-[3px] border-ink bg-plate' : 'bg-ink'
									]}
								></span>
								<span class="sr-only">{benefit.nutrient[lang]}</span>
							{:else}
								<span class="mx-auto block size-1 rounded-full bg-line-strong"></span>
							{/if}
						</td>
					{/each}
				</tr>
				{#if open}
					<tr>
						<td colspan={GOALS.length + 1} class="max-w-0 pt-1 pb-4">
							<FoodDetails {food} {lang} {viewHref} />
						</td>
					</tr>
				{/if}
			{/each}
		</tbody>
	</table>
</div>
