<script lang="ts">
	import LeafIcon from 'phosphor-svelte/lib/LeafIcon';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import { afterNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import AllRounders from '#lib/components/food/AllRounders.svelte';
	import FoodDetails from '#lib/components/food/FoodDetails.svelte';
	import {
		BENEFITS,
		FOODS,
		GOALS,
		LANGS,
		searchFoods,
		type BenefitId,
		type Food,
		type Lang
	} from '#lib/food.js';

	type View = 'all' | BenefitId;

	const copy = {
		en: {
			title: 'Food',
			ogTitle: 'Food for training and health',
			description: 'Foods and ingredients grouped by what they do for the body.',
			language: 'Language',
			vegan: 'Vegan',
			search: 'Food or nutrient',
			views: 'Goals and food groups',
			all: 'All-rounders',
			plant: 'Plant-based',
			meat: 'Meat and fish',
			dairy: 'Dairy and eggs',
			vegetables: 'Half the plate: vegetables',
			starches: 'A quarter: grains, potatoes and legumes',
			proteinUnit: 'Values are protein per 100 g.',
			alsoGoodFor: 'Also good for',
			next: 'Next',
			noResults: 'No food matches',
			tryNutrient: 'Try a nutrient, such as magnesium.',
			disclaimer:
				'General nutrition information, not medical advice. Protein values are typical for the food as eaten and vary by brand.'
		},
		de: {
			title: 'Ernährung',
			ogTitle: 'Ernährung für Training und Gesundheit',
			description: 'Lebensmittel und Zutaten, sortiert nach dem, was sie für den Körper tun.',
			language: 'Sprache',
			vegan: 'Vegan',
			search: 'Zutat oder Nährstoff',
			views: 'Ziele und Lebensmittelgruppen',
			all: 'Allrounder',
			plant: 'Pflanzlich',
			meat: 'Fleisch und Fisch',
			dairy: 'Milchprodukte und Eier',
			vegetables: 'Der halbe Teller: Gemüse',
			starches: 'Ein Viertel: Getreide, Kartoffeln und Hülsenfrüchte',
			proteinUnit: 'Angegeben ist das Protein pro 100 g.',
			alsoGoodFor: 'Auch gut für',
			next: 'Weiter',
			noResults: 'Kein Lebensmittel gefunden',
			tryNutrient: 'Versuche es mit einem Nährstoff, zum Beispiel Magnesium.',
			disclaimer:
				'Allgemeine Ernährungsinformationen, keine medizinische Beratung. Proteinwerte sind typisch für das verzehrfertige Lebensmittel und variieren je nach Marke.'
		}
	} satisfies Record<Lang, Record<string, string>>;

	const VIEW_GROUPS: View[][] = [
		['all'],
		GOALS.map(({ id }) => id),
		BENEFITS.filter((benefit) => !GOALS.includes(benefit)).map(({ id }) => id)
	];
	const VIEWS = VIEW_GROUPS.flat();
	const MAX_PROTEIN = Math.max(...FOODS.map((food) => food.protein ?? 0));

	const params = $derived(page.url.searchParams);
	const lang = $derived<Lang>(params.get('lang') === 'de' ? 'de' : 'en');
	const vegan = $derived(params.get('diet') === 'vegan');
	const benefit = $derived(BENEFITS.find(({ id }) => id === params.get('view')));
	const view = $derived<View>(benefit?.id ?? 'all');
	const t = $derived(copy[lang]);

	const foods = $derived(vegan ? FOODS.filter((food) => food.vegan) : FOODS);
	const nextView = $derived(VIEWS[(VIEWS.indexOf(view) + 1) % VIEWS.length]);

	let query = $state('');
	const searching = $derived(query.trim() !== '');
	const results = $derived(searching ? searchFoods(foods, query) : []);

	const lists = $derived.by(() => {
		if (!benefit) return [];
		const matches = foods.filter((food) => food.benefits[benefit.id]);

		if (benefit.id === 'muscle') {
			const ranked = matches.toSorted((a, b) => b.protein! - a.protein!);
			return [
				{ title: t.plant, foods: ranked.filter((food) => food.vegan) },
				{ title: t.meat, foods: ranked.filter((food) => food.animalSource === 'meat') },
				{ title: t.dairy, foods: ranked.filter((food) => food.animalSource === 'dairy') }
			].filter((list) => list.foods.length);
		}

		if (benefit.id === 'sides') {
			return [
				{ title: t.vegetables, foods: matches.filter((food) => food.plate === 'vegetables') },
				{ title: t.starches, foods: matches.filter((food) => food.plate === 'starches') }
			];
		}

		return [{ title: '', foods: matches }];
	});

	function href(change: { view?: View; vegan?: boolean; lang?: Lang }) {
		const next = { view, vegan, lang, ...change };

		const search = [
			next.view !== 'all' && `view=${next.view}`,
			next.vegan && 'diet=vegan',
			next.lang === 'de' && 'lang=de'
		]
			.filter(Boolean)
			.join('&');

		return search ? resolve(`/food?${search}`) : resolve('/food');
	}

	const viewHref = (id: View) => href({ view: id });

	function viewLabel(id: View) {
		return BENEFITS.find((item) => item.id === id)?.short[lang] ?? t.all;
	}

	function otherBenefits(food: Food) {
		return BENEFITS.filter(({ id }) => id !== view && food.benefits[id]);
	}

	afterNavigate(({ type, from, to }) => {
		const linked = BENEFITS.find(({ id }) => `#${id}` === to?.url.hash);
		if (linked) {
			goto(viewHref(linked.id), { replace: true });
			return;
		}

		const sameLang = from?.url.searchParams.get('lang') === to?.url.searchParams.get('lang');
		if (type === 'popstate' || (type === 'link' && sameLang)) query = '';
	});

	$effect(() => {
		document.documentElement.lang = lang;
		return () => (document.documentElement.lang = 'en');
	});
</script>

<svelte:head>
	<title>{benefit ? `${benefit.title[lang]} | ` : ''}{t.title} | zone-0</title>
	<meta name="description" content={t.description} />
	<meta property="og:title" content={t.ogTitle} />
	<meta property="og:description" content={t.description} />
	<meta property="og:type" content="website" />
</svelte:head>

<header
	class="-mt-10 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-5 pt-4 pb-6 bleed-plate lg:flex lg:items-end lg:pt-12 lg:pb-0"
>
	<h1 class="title-standing text-[clamp(2.75rem,7vw,5.5rem)] lg:mr-auto">{t.title}</h1>

	<ul aria-label={t.language} class="-mr-2 flex text-sm font-semibold lg:order-last lg:pb-4">
		{#each LANGS as option (option)}
			<li>
				<a
					href={href({ lang: option })}
					hreflang={option}
					data-sveltekit-reset="false"
					data-sveltekit-replacestate
					aria-current={lang === option ? 'true' : undefined}
					class={[
						'flex h-11 items-center px-2 transition-colors',
						lang === option ? 'text-ink underline underline-offset-4' : 'text-ink/70 hover:text-ink'
					]}
				>
					{option.toUpperCase()}
				</a>
			</li>
		{/each}
	</ul>

	<search class="col-span-2 flex gap-2 lg:pb-4">
		<label class="relative min-w-0 grow md:w-72">
			<span class="sr-only">{t.search}</span>
			<MagnifyingGlassIcon
				size={18}
				class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ash"
			/>
			<input
				type="search"
				bind:value={query}
				placeholder={t.search}
				autocomplete="off"
				enterkeyhint="search"
				class="h-11 w-full rounded-full border-2 border-ink bg-white pr-4 pl-11 text-base text-ellipsis placeholder:text-ash"
			/>
		</label>
		<button
			type="button"
			aria-pressed={vegan}
			onclick={() => goto(href({ vegan: !vegan }), { replace: true, reset: false })}
			class={[
				'inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-4 text-sm font-semibold transition-colors active:scale-[0.97]',
				vegan ? 'bg-ink text-white' : 'text-ink hover:bg-ink/10'
			]}
		>
			<LeafIcon size={14} weight="fill" />
			{t.vegan}
		</button>
	</search>
</header>

<div class="mt-6 lg:mt-16 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-14">
	<nav aria-label={t.views} class="lg:sticky lg:top-28 lg:self-start">
		<div class="flex flex-wrap gap-2 lg:flex-col lg:gap-5">
			{#each VIEW_GROUPS as group (group[0])}
				<ul class="contents lg:block">
					{#each group as id (id)}
						{@const current = !searching && view === id}
						<li>
							<a
								href={viewHref(id)}
								aria-current={current ? 'page' : undefined}
								class={[
									'flex h-10 items-center justify-between rounded-full border-2 px-3.5 text-sm font-semibold whitespace-nowrap transition-colors active:scale-[0.97] lg:border-transparent',
									current
										? 'border-ink bg-ink text-white'
										: 'border-line-strong hover:border-ink lg:hover:border-transparent lg:hover:bg-ink/10'
								]}
							>
								{viewLabel(id)}
								{#if id !== 'all'}
									<span
										aria-hidden="true"
										class={[
											'hidden font-medium tabular-nums lg:inline',
											current ? 'text-white/70' : 'text-ash'
										]}
									>
										{foods.filter((food) => food.benefits[id]).length}
									</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			{/each}
		</div>
	</nav>

	<div class="mt-8 lg:mt-0">
		<p role="status" class="sr-only">
			{#if searching}{t.search}: {results.length}{/if}
		</p>

		{#if searching}
			<h2 class="text-[1.75rem] leading-tight font-cast md:text-4xl">
				{results.length ? `“${query.trim()}”` : t.noResults}
			</h2>
			{#if results.length}
				<ul class="mt-5 rounded-slab bg-white px-5 md:px-6">
					{#each results as food (food.name.en)}
						<li class="border-t border-line py-4 first:border-t-0">
							<h3 class="mb-1.5 text-[17px] font-semibold tracking-tight">{food.name[lang]}</h3>
							<FoodDetails {food} {lang} {viewHref} />
						</li>
					{/each}
				</ul>
			{:else}
				<p class="mt-1.5 text-[15px] text-ash">{t.tryNutrient}</p>
			{/if}
		{:else if !benefit}
			<AllRounders {foods} {lang} {viewHref} />
		{:else}
			<h2 class="text-[1.75rem] leading-tight font-cast md:text-4xl">
				{benefit.title[lang]}
			</h2>
			<p class="mt-1.5 max-w-2xl text-[15px] text-pretty text-ash">
				{benefit.lead[lang]}
				{#if benefit.id === 'muscle'}{t.proteinUnit}{/if}
			</p>

			{#each lists as list (list.title)}
				{#if list.title}<h3 class="mt-8 text-lg font-bold">{list.title}</h3>{/if}
				<ul
					class={[
						'gap-x-10 overflow-hidden rounded-slab bg-white px-5 md:columns-2 md:px-6',
						list.title ? 'mt-2.5' : 'mt-5'
					]}
				>
					{#each list.foods as food (food.name.en)}
						{@const { nutrient, why } = food.benefits[benefit.id]!}
						{@const others = otherBenefits(food)}
						<li class="break-inside-avoid py-3.5 shadow-[0_-1px_var(--color-line)]">
							<div class="flex items-baseline justify-between gap-3">
								<svelte:element
									this={list.title ? 'h4' : 'h3'}
									class="text-[17px] leading-snug font-semibold tracking-tight"
								>
									{food.name[lang]}
								</svelte:element>
								{#if benefit.id === 'muscle'}
									<p class="shrink-0 font-semibold tabular-nums">{food.protein} g</p>
								{:else}
									<p class="text-right text-sm text-ash">{nutrient[lang]}</p>
								{/if}
							</div>

							{#if benefit.id === 'muscle'}
								<div class="my-1.5 h-1.5 overflow-hidden rounded-full bg-mist">
									<div
										class="h-full rounded-full bg-accent"
										style:width="{(food.protein! / MAX_PROTEIN) * 100}%"
									></div>
								</div>
							{/if}

							<p class="mt-0.5 text-[15px] leading-snug text-pretty text-ash">{why[lang]}</p>

							{#if others.length && benefit.id !== 'muscle'}
								<p class="mt-0.5 text-sm text-ash">
									{t.alsoGoodFor}
									{#each others as { id, short }, i (id)}
										{i ? ', ' : ''}<a
											href={viewHref(id)}
											class="inline-block py-1 font-medium text-ink underline decoration-line-strong underline-offset-3 hover:decoration-ink"
										>
											{lang === 'en' ? short.en.toLowerCase() : short.de}
										</a>
									{/each}
								</p>
							{/if}
						</li>
					{/each}
				</ul>
			{/each}
		{/if}

		{#if !searching}
			<a
				href={viewHref(nextView)}
				class="mt-6 inline-flex h-11 items-center rounded-full border-2 border-line-strong px-5 text-sm font-semibold transition-colors hover:border-ink active:scale-[0.97]"
			>
				{t.next}: {viewLabel(nextView)}
			</a>
		{/if}

		<p class="mt-12 max-w-2xl text-sm text-ash">{t.disclaimer}</p>
	</div>
</div>
