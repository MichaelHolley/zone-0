<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CircleNotchIcon from 'phosphor-svelte/lib/CircleNotchIcon';
	import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
	import { formatLongDate } from '#lib/format.js';
	import { setStrengthWorkoutType } from '#lib/remote/training.remote.js';

	type WorkoutType = { id: number; name: string };

	let {
		activityId,
		date,
		workoutTypeId,
		workoutTypes
	}: {
		activityId: number;
		date: string;
		workoutTypeId: number | null;
		workoutTypes: WorkoutType[];
	} = $props();

	const popoverId = $derived(`workout-type-${activityId}`);
	let popover: HTMLDivElement;
	let search = $state('');
	let status = $state<'idle' | 'saving' | 'saved' | 'failed'>('idle');

	const savedName = $derived(workoutTypes.find((type) => type.id === workoutTypeId)?.name ?? null);
	// Assigned optimistically while saving, until the refreshed data replaces it
	let name = $derived(savedName);

	const newName = $derived(search.normalize('NFKC').trim().replace(/\s+/g, ' '));
	const key = $derived(newName.toLowerCase());
	const matches = $derived(workoutTypes.filter((type) => type.name.toLowerCase().includes(key)));
	const exact = $derived(matches.find((type) => type.name.toLowerCase() === key));
	const enterTarget = $derived(key ? (exact ?? matches[0]) : undefined);

	const option =
		'flex w-full items-center justify-between gap-2 rounded-[2px] px-3 py-2 text-left -outline-offset-2 hover:bg-mist';

	async function save(workoutType: number | string | null, label: string | null) {
		popover.hidePopover();
		name = label;
		status = 'saving';

		try {
			await setStrengthWorkoutType({ activityId, workoutType });
			status = 'saved';
		} catch {
			name = savedName;
			status = 'failed';
		}
	}

	function choose(type: WorkoutType) {
		if (type.id === workoutTypeId) popover.hidePopover();
		else void save(type.id, type.name);
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!newName) return;

		if (enterTarget) choose(enterTarget);
		else void save(newName, newName);
	}

	function moveFocus(event: KeyboardEvent) {
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		event.preventDefault();

		const stops = [...popover.querySelectorAll<HTMLElement>('input, button')];
		const current = stops.indexOf(document.activeElement as HTMLElement);
		const next = current + (event.key === 'ArrowDown' ? 1 : -1);
		stops[(next + stops.length) % stops.length]?.focus();
	}
</script>

<button
	type="button"
	popovertarget={popoverId}
	onclick={(event) => {
		if (status === 'saving') event.preventDefault();
	}}
	aria-disabled={status === 'saving'}
	aria-label="Workout type for strength session on {formatLongDate(date)}: {name ?? 'not set'}"
	style:anchor-name="--{popoverId}"
	class={[
		'inline-flex max-w-56 items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium whitespace-nowrap transition-colors hover:border-ink',
		name ? 'border-line-strong' : 'border-dashed border-line-strong text-ash',
		status === 'failed' && 'border-bad'
	]}
>
	{#if !name}
		<PlusIcon aria-hidden="true" class="shrink-0" />
	{/if}
	<span class="truncate">{name ?? 'Add type'}</span>

	{#if status === 'saving'}
		<CircleNotchIcon aria-hidden="true" class="shrink-0 text-ash motion-safe:animate-spin" />
	{:else if status === 'saved'}
		<span class="saved flex shrink-0 text-good" onanimationend={() => (status = 'idle')}>
			<CheckIcon aria-hidden="true" weight="bold" />
		</span>
	{:else if name}
		<CaretDownIcon aria-hidden="true" class="shrink-0 text-ash" />
	{/if}
</button>

<span role="status" class="sr-only">{status === 'saved' ? 'Workout type saved' : ''}</span>
{#if status === 'failed'}
	<p role="alert" class="mt-1 text-xs text-bad">Not saved. Try again.</p>
{/if}

<div
	{@attach (node) => {
		popover = node;
	}}
	id={popoverId}
	popover="auto"
	role="dialog"
	aria-label="Choose workout type"
	style:position-anchor="--{popoverId}"
	ontoggle={(event) => {
		if (event.newState === 'closed') search = '';
	}}
	class="picker m-auto w-64 rounded-slab border border-line-strong bg-white p-1.5 text-ink shadow-lg"
>
	<form onsubmit={submit}>
		<!-- svelte-ignore a11y_autofocus (only takes effect when the popover opens) -->
		<input
			autofocus
			bind:value={search}
			onkeydown={moveFocus}
			maxlength={80}
			autocomplete="off"
			enterkeyhint="done"
			placeholder="Find or create a type"
			aria-label="Find or create a workout type"
			class="w-full rounded-[2px] border border-line-strong px-3 py-2 text-base"
		/>

		<ul class="mt-1 max-h-56 overflow-y-auto">
			{#each matches as type (type.id)}
				<li>
					<button
						type="button"
						onclick={() => choose(type)}
						onkeydown={moveFocus}
						aria-current={type.id === workoutTypeId}
						class={[option, type === enterTarget && 'bg-mist']}
					>
						<span class="truncate">{type.name}</span>
						{#if type.id === workoutTypeId}
							<CheckIcon aria-hidden="true" weight="bold" class="shrink-0" />
						{/if}
					</button>
				</li>
			{/each}
		</ul>

		{#if newName && !exact}
			<button
				type="button"
				onclick={() => save(newName, newName)}
				onkeydown={moveFocus}
				class={[option, 'justify-start font-medium', !enterTarget && 'bg-mist']}
			>
				<PlusIcon aria-hidden="true" class="shrink-0" />
				<span class="truncate">Create “{newName}”</span>
			</button>
		{:else if workoutTypes.length === 0}
			<p class="px-3 py-2 text-ash">Type a name to create your first type.</p>
		{/if}

		{#if workoutTypeId !== null && !newName}
			<button
				type="button"
				onclick={() => save(null, null)}
				onkeydown={moveFocus}
				class={[option, 'mt-1 border-t border-line text-ash']}
			>
				Remove type
			</button>
		{/if}
	</form>
</div>

<style>
	@supports (position-area: block-end) {
		.picker {
			inset: auto;
			margin: 0.25rem 0;
			position-area: block-end span-inline-end;
			position-try-fallbacks:
				flip-block,
				flip-inline,
				flip-block flip-inline;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.picker:popover-open {
			transition:
				opacity 0.12s ease-out,
				translate 0.12s ease-out;

			@starting-style {
				opacity: 0;
				translate: 0 -0.25rem;
			}
		}
	}

	.saved {
		animation: fade-out 0.3s ease-in 1.2s forwards;
	}

	@keyframes fade-out {
		to {
			opacity: 0;
		}
	}
</style>
