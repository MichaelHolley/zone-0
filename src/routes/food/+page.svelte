<script lang="ts">
	import ArrowsClockwiseIcon from 'phosphor-svelte/lib/ArrowsClockwiseIcon';
	import BarbellIcon from 'phosphor-svelte/lib/BarbellIcon';
	import BoneIcon from 'phosphor-svelte/lib/BoneIcon';
	import BowlFoodIcon from 'phosphor-svelte/lib/BowlFoodIcon';
	import BrainIcon from 'phosphor-svelte/lib/BrainIcon';
	import DropIcon from 'phosphor-svelte/lib/DropIcon';
	import HeartbeatIcon from 'phosphor-svelte/lib/HeartbeatIcon';
	import LeafIcon from 'phosphor-svelte/lib/LeafIcon';
	import LightningIcon from 'phosphor-svelte/lib/LightningIcon';
	import PepperIcon from 'phosphor-svelte/lib/PepperIcon';
	import PlantIcon from 'phosphor-svelte/lib/PlantIcon';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PillToggle from '#lib/components/PillToggle.svelte';
	import { BENEFITS, FOODS, LANGS, type BenefitId, type Food, type Lang } from '#lib/food.js';
	import { scrollToSection, trackSections } from '#lib/sections.js';

	const icons = {
		muscle: BarbellIcon,
		fuel: LightningIcon,
		recovery: ArrowsClockwiseIcon,
		heart: HeartbeatIcon,
		gut: PlantIcon,
		brain: BrainIcon,
		bones: BoneIcon,
		skin: DropIcon,
		sides: BowlFoodIcon,
		spices: PepperIcon
	} satisfies Record<BenefitId, unknown>;

	const copy = {
		en: {
			title: 'Food',
			ogTitle: 'Food for training and health',
			description: 'Foods and ingredients grouped by what they do for the body.',
			language: 'Language',
			diet: 'Diet',
			all: 'All foods',
			veganOnly: 'Vegan only',
			benefits: 'Benefits',
			vegan: 'Vegan',
			plant: 'Plant-based',
			meat: 'Meat and fish',
			dairy: 'Dairy and eggs',
			alsoGoodFor: 'Also good for',
			disclaimer:
				'General nutrition information, not medical advice. Protein values are typical for the food as eaten and vary by brand.'
		},
		de: {
			title: 'Ernährung',
			ogTitle: 'Ernährung für Training und Gesundheit',
			description: 'Lebensmittel und Zutaten, sortiert nach dem, was sie für den Körper tun.',
			language: 'Sprache',
			diet: 'Ernährungsweise',
			all: 'Alle Lebensmittel',
			veganOnly: 'Nur vegan',
			benefits: 'Wirkungen',
			vegan: 'Vegan',
			plant: 'Pflanzlich',
			meat: 'Fleisch und Fisch',
			dairy: 'Milchprodukte und Eier',
			alsoGoodFor: 'Auch gut für',
			disclaimer:
				'Allgemeine Ernährungsinformationen, keine medizinische Beratung. Proteinwerte sind typisch für das verzehrfertige Lebensmittel und variieren je nach Marke.'
		}
	} satisfies Record<Lang, Record<string, string>>;

	const lang = $derived<Lang>(page.url.searchParams.get('lang') === 'de' ? 'de' : 'en');
	const t = $derived(copy[lang]);

	function setLang(next: Lang) {
		goto(next === 'de' ? resolve('/food?lang=de') : resolve('/food'), {
			replace: true,
			reset: false
		});
	}

	$effect(() => {
		document.documentElement.lang = lang;
		return () => (document.documentElement.lang = 'en');
	});

	const titles = $derived(
		Object.fromEntries(BENEFITS.map((b) => [b.id, b.title[lang]])) as Record<BenefitId, string>
	);

	const diets = ['all', 'vegan'] as const;
	let diet = $state<(typeof diets)[number]>('all');

	const foods = $derived(diet === 'vegan' ? FOODS.filter((food) => food.vegan) : FOODS);

	const groups = $derived(
		BENEFITS.map((benefit) => ({
			...benefit,
			foods: foods.filter((food) => food.benefits[benefit.id])
		}))
	);

	const proteinGroups = $derived(
		(['plant', 'meat', 'dairy'] as const)
			.map((id) => ({
				id,
				foods: foods
					.filter(
						(food) =>
							food.protein !== undefined && (id === 'plant' ? food.vegan : food.animalSource === id)
					)
					.sort((a, b) => b.protein! - a.protein!)
			}))
			.filter((group) => group.foods.length)
	);
	const maxProtein = Math.max(...FOODS.map((food) => food.protein ?? 0));

	const benefitIds = BENEFITS.map((benefit) => benefit.id);
	let activeBenefit = $state<BenefitId>(benefitIds[0]);

	function centerInStrip(link: HTMLElement) {
		const strip = link.closest('ul')!;
		strip.scrollTo({ left: link.offsetLeft - (strip.clientWidth - link.offsetWidth) / 2 });
	}

	function otherBenefits(food: Food, current: BenefitId) {
		return (Object.keys(food.benefits) as BenefitId[]).filter((id) => id !== current);
	}
</script>

<svelte:head>
	<title>{t.title} | zone-0</title>
	<meta name="description" content={t.description} />
	<meta property="og:title" content={t.ogTitle} />
	<meta property="og:description" content={t.description} />
	<meta property="og:type" content="website" />
</svelte:head>

<PageHeader title={t.title} subtitle={t.description} />

<div class="-mt-4 mb-4 flex flex-wrap items-center justify-between gap-2">
	<PillToggle
		options={diets}
		bind:value={diet}
		label={(option) => (option === 'all' ? t.all : t.veganOnly)}
		icon={(option) => (option === 'vegan' ? LeafIcon : undefined)}
		ariaLabel={t.diet}
	/>
	<PillToggle
		options={LANGS}
		bind:value={() => lang, setLang}
		label={(option) => option.toUpperCase()}
		ariaLabel={t.language}
	/>
</div>

<nav
	{@attach trackSections(benefitIds, (id) => (activeBenefit = id))}
	aria-label={t.benefits}
	class="sticky top-[81px] z-[5] -mx-4 mb-10 border-b border-line bg-white md:mx-0"
>
	<ul
		class="relative flex [scrollbar-width:none] gap-6 overflow-x-auto px-4 motion-safe:scroll-smooth md:px-0 lg:justify-between lg:gap-4"
	>
		{#each BENEFITS as benefit (benefit.id)}
			{@const current = activeBenefit === benefit.id}
			<li class="shrink-0">
				<a
					{@attach current && centerInStrip}
					href="#{benefit.id}"
					onclick={(event) => scrollToSection(event, benefit.id)}
					aria-current={current ? 'location' : undefined}
					class={[
						'block border-b-2 py-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:-outline-offset-2',
						current ? 'border-accent text-ink' : 'border-transparent text-ash hover:text-ink'
					]}
				>
					{benefit.title[lang]}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<div class="space-y-16">
	{#each groups as group (group.id)}
		{@const Icon = icons[group.id]}
		<section
			id={group.id}
			aria-labelledby="{group.id}-title"
			tabindex="-1"
			class="scroll-mt-38 outline-none"
		>
			<header class="mb-5 flex items-start gap-3">
				<span
					class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"
				>
					<Icon size={18} weight="bold" />
				</span>
				<div>
					<h2 id="{group.id}-title" class="text-[22px] leading-tight font-semibold tracking-tight">
						{group.title[lang]}
					</h2>
					<p class="mt-1 max-w-2xl text-[15px] text-ash">{group.lead[lang]}</p>
				</div>
			</header>

			{#if group.id === 'muscle'}
				<div class="space-y-8">
					{#each proteinGroups as source (source.id)}
						<div>
							<h3 class="mb-3 text-sm font-semibold tracking-wide text-accent uppercase">
								{t[source.id]}
							</h3>
							<ol class="gap-x-10 rounded-2xl border border-line bg-white px-5 py-2 md:columns-2">
								{#each source.foods as food (food.name.en)}
									{@const benefit = food.benefits.muscle!}
									<li class="break-inside-avoid py-3">
										<div class="flex items-baseline justify-between gap-4">
											<h4 class="font-semibold">{food.name[lang]}</h4>
											<p class="shrink-0 text-sm text-ash">
												<span class="text-base font-semibold text-ink tabular-nums">
													{food.protein} g
												</span>
												/ 100 g
											</p>
										</div>
										<div class="mt-2 h-1.5 overflow-hidden rounded-full bg-mist">
											<div
												class="h-full rounded-full bg-accent"
												style:width="{(food.protein! / maxProtein) * 100}%"
											></div>
										</div>
										<p class="mt-2 text-sm text-ash">
											<span class="font-medium text-ink">{benefit.nutrient[lang]}.</span>
											{benefit.why[lang]}
										</p>
									</li>
								{/each}
							</ol>
						</div>
					{/each}
				</div>
			{:else}
				<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{#each group.foods as food (food.name.en)}
						{@const benefit = food.benefits[group.id]!}
						{@const others = otherBenefits(food, group.id)}
						<li class="flex flex-col rounded-2xl border border-line bg-white p-5">
							<div class="flex items-baseline justify-between gap-3 text-[13px] font-semibold">
								<p class="tracking-wide text-accent uppercase">{benefit.nutrient[lang]}</p>
								{#if food.vegan && diet === 'all'}
									<LeafIcon size={16} weight="fill" class="shrink-0 self-center text-good">
										<title>{t.vegan}</title>
									</LeafIcon>
								{/if}
							</div>
							<h3 class="mt-1 text-lg font-semibold tracking-tight">{food.name[lang]}</h3>
							<p class="mt-1.5 text-[15px] leading-snug text-ash">{benefit.why[lang]}</p>
							{#if others.length}
								<ul
									aria-label={t.alsoGoodFor}
									class="mt-auto flex flex-wrap gap-1.5 pt-4 text-[13px] font-medium"
								>
									{#each others as id (id)}
										<li>
											<a
												href="#{id}"
												onclick={(event) => scrollToSection(event, id)}
												class="block rounded-full bg-mist px-2.5 py-1 text-ash transition-colors hover:bg-ink hover:text-white"
											>
												{titles[id]}
											</a>
										</li>
									{/each}
								</ul>
							{/if}
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	{/each}
</div>

<p class="mt-16 border-t border-line pt-6 text-sm text-ash">{t.disclaimer}</p>
