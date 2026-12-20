<script lang="ts">
	import { tick } from 'svelte';
	import { formatLongDate } from '#lib/format.js';
	import { setStrengthWorkoutType } from '#lib/remote/training.remote.js';

	let {
		activityId,
		date,
		workoutTypeId,
		workoutTypes
	}: {
		activityId: number;
		date: string;
		workoutTypeId: number | null;
		workoutTypes: { id: number; name: string }[];
	} = $props();

	let selected = $derived(workoutTypeId ?? 0);
	let adding = $state(false);
	let name = $state('');
	let pending = $state(false);
	let message = $state('');
	let failed = $state(false);
	let selectElement: HTMLSelectElement | undefined;

	async function save(workoutType: number | string | null) {
		if (pending) return;
		pending = true;
		message = '';
		failed = false;
		const restoreFocus = adding;
		try {
			await setStrengthWorkoutType({ activityId, workoutType });
			adding = false;
			name = '';
			message = 'Saved';
		} catch {
			selected = workoutTypeId ?? 0;
			failed = true;
			message = 'Could not save. Try again.';
		} finally {
			pending = false;
		}
		if (restoreFocus && !failed) {
			await tick();
			selectElement?.focus();
		}
	}

	function selectType() {
		if (selected === -1) {
			selected = workoutTypeId ?? 0;
			adding = true;
			message = '';
		} else {
			void save(selected === 0 ? null : selected);
		}
	}

	async function cancelAdding() {
		adding = false;
		name = '';
		message = '';
		await tick();
		selectElement?.focus();
	}
</script>

<div class="w-52">
	<select
		{@attach (node) => {
			selectElement = node;
			return () => {
				selectElement = undefined;
			};
		}}
		bind:value={selected}
		onchange={selectType}
		disabled={pending || adding}
		aria-label="Workout type for strength session on {formatLongDate(date)}"
		class="w-full rounded-lg border border-line-strong bg-white px-3 py-2 text-sm text-ink hover:border-ink disabled:opacity-60"
	>
		<option value={0}>Not set</option>
		{#each workoutTypes as type (type.id)}
			<option value={type.id}>{type.name}</option>
		{/each}
		<option value={-1}>Add new type…</option>
	</select>

	{#if adding}
		<form
			class="mt-2 space-y-2"
			onsubmit={(event) => {
				event.preventDefault();
				void save(name.trim());
			}}
		>
			<input
				{@attach (node) => node.focus()}
				bind:value={name}
				required
				maxlength={80}
				disabled={pending}
				aria-label="New workout type for strength session on {formatLongDate(date)}"
				placeholder="Workout type name"
				class="w-full rounded-lg border border-line-strong px-3 py-2 text-sm disabled:opacity-60"
			/>
			<div class="flex gap-2">
				<button
					type="submit"
					disabled={pending || !name.trim()}
					class="rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
				>
					Save type
				</button>
				<button
					type="button"
					onclick={cancelAdding}
					disabled={pending}
					class="rounded-lg px-3 py-1.5 text-sm font-medium text-ash hover:text-ink disabled:opacity-60"
				>
					Cancel
				</button>
			</div>
		</form>
	{/if}

	<p role="status" class={['mt-1 text-xs', failed ? 'text-red-600' : 'text-ash']}>
		{pending ? 'Saving…' : message}
	</p>
</div>
