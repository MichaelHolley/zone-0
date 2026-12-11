<script lang="ts">
	import ArrowsClockwiseIcon from 'phosphor-svelte/lib/ArrowsClockwiseIcon';
	import BarbellIcon from 'phosphor-svelte/lib/BarbellIcon';
	import BoneIcon from 'phosphor-svelte/lib/BoneIcon';
	import BrainIcon from 'phosphor-svelte/lib/BrainIcon';
	import DropIcon from 'phosphor-svelte/lib/DropIcon';
	import HeartbeatIcon from 'phosphor-svelte/lib/HeartbeatIcon';
	import LightningIcon from 'phosphor-svelte/lib/LightningIcon';
	import PepperIcon from 'phosphor-svelte/lib/PepperIcon';
	import PlantIcon from 'phosphor-svelte/lib/PlantIcon';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PillToggle from '#lib/components/PillToggle.svelte';
	import { BENEFITS, FOODS, type BenefitId, type Food } from '#lib/food.js';

	const icons = {
		muscle: BarbellIcon,
		fuel: LightningIcon,
		recovery: ArrowsClockwiseIcon,
		heart: HeartbeatIcon,
		gut: PlantIcon,
		brain: BrainIcon,
		bones: BoneIcon,
		skin: DropIcon,
		spices: PepperIcon
	} satisfies Record<BenefitId, unknown>;

	const titles = Object.fromEntries(BENEFITS.map((b) => [b.id, b.title])) as Record<
		BenefitId,
		string
	>;

	const diets = ['all', 'vegan'] as const;
	let diet = $state<(typeof diets)[number]>('all');

	const foods = $derived(diet === 'vegan' ? FOODS.filter((food) => food.vegan) : FOODS);

	const groups = $derived(
		BENEFITS.map((benefit) => ({
			...benefit,
			foods: foods.filter((food) => food.benefits[benefit.id])
		}))
	);

	const proteinFoods = $derived(
		foods.filter((food) => food.protein !== undefined).sort((a, b) => b.protein! - a.protein!)
	);
	const maxProtein = Math.max(...FOODS.map((food) => food.protein ?? 0));

	function otherBenefits(food: Food, current: BenefitId) {
		return (Object.keys(food.benefits) as BenefitId[]).filter((id) => id !== current);
	}

	const description = 'Foods and ingredients grouped by what they do for the body.';
</script>

<svelte:head>
	<title>Food | zone-0</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="Food for training and health" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
</svelte:head>

<PageHeader title="Food" subtitle={description} />

<div class="-mt-4 mb-14 space-y-4">
	<PillToggle
		options={diets}
		bind:value={diet}
		label={(option) => (option === 'all' ? 'All foods' : 'Vegan only')}
		ariaLabel="Diet"
	/>
	<nav aria-label="Benefits">
		<ul class="flex flex-wrap gap-2">
			{#each groups as group (group.id)}
				{@const Icon = icons[group.id]}
				<li>
					<a
						href="#{group.id}"
						class="flex items-center gap-2 rounded-full border border-line-strong py-1.5 pr-4 pl-3 text-sm font-medium transition-colors hover:border-ink active:scale-[0.97]"
					>
						<Icon size={16} weight="bold" class="text-accent" />
						{group.title}
						<span class="text-ash tabular-nums">{group.foods.length}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</div>

<div class="space-y-16">
	{#each groups as group (group.id)}
		{@const Icon = icons[group.id]}
		<section id={group.id} aria-labelledby="{group.id}-title" class="scroll-mt-28">
			<header class="mb-5 flex items-start gap-3">
				<span
					class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent"
				>
					<Icon size={18} weight="bold" />
				</span>
				<div>
					<h2 id="{group.id}-title" class="text-[22px] leading-tight font-semibold tracking-tight">
						{group.title}
					</h2>
					<p class="mt-1 max-w-2xl text-[15px] text-ash">{group.lead}</p>
				</div>
			</header>

			{#if group.id === 'muscle'}
				<ol class="gap-x-10 rounded-2xl border border-line bg-white px-5 py-2 md:columns-2">
					{#each proteinFoods as food (food.name)}
						{@const benefit = food.benefits.muscle!}
						<li class="break-inside-avoid py-3">
							<div class="flex items-baseline justify-between gap-4">
								<h3 class="font-semibold">
									{food.name}
									{#if food.vegan && diet === 'all'}
										<span class="ml-1 text-[13px] font-medium text-good">Vegan</span>
									{/if}
								</h3>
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
								<span class="font-medium text-ink">{benefit.nutrient}.</span>
								{benefit.why}
							</p>
						</li>
					{/each}
				</ol>
			{:else}
				<ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{#each group.foods as food (food.name)}
						{@const benefit = food.benefits[group.id]!}
						{@const others = otherBenefits(food, group.id)}
						<li class="flex flex-col rounded-2xl border border-line bg-white p-5">
							<div class="flex items-baseline justify-between gap-3 text-[13px] font-semibold">
								<p class="tracking-wide text-accent uppercase">{benefit.nutrient}</p>
								{#if food.vegan && diet === 'all'}<p class="text-good">Vegan</p>{/if}
							</div>
							<h3 class="mt-1 text-lg font-semibold tracking-tight">{food.name}</h3>
							<p class="mt-1.5 text-[15px] leading-snug text-ash">{benefit.why}</p>
							{#if others.length}
								<ul
									aria-label="Also good for"
									class="mt-auto flex flex-wrap gap-1.5 pt-4 text-[13px] font-medium"
								>
									{#each others as id (id)}
										<li>
											<a
												href="#{id}"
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

<p class="mt-16 border-t border-line pt-6 text-sm text-ash">
	General nutrition information, not medical advice. Protein values are typical for the food as
	eaten and vary by brand.
</p>
