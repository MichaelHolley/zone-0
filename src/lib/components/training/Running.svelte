<script lang="ts">
	import { Chart } from '@tanstack/charts/svelte';
	import Cell from '#lib/components/Cell.svelte';
	import EmptyState from '#lib/components/EmptyState.svelte';
	import Legend from '#lib/components/Legend.svelte';
	import Panel from '#lib/components/Panel.svelte';
	import RowHeader from '#lib/components/RowHeader.svelte';
	import Table from '#lib/components/Table.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import {
		distanceUnit,
		formatDistance,
		formatDuration,
		formatLongDate,
		formatNumber,
		formatPace,
		orDash,
		type MeasurementSystem
	} from '#lib/format.js';
	import { getRunning } from '#lib/remote/training.remote.js';
	import { average, sum } from '#lib/stats.js';
	import { RUN_SYMBOLS, paceChart, zoneShareChart } from './charts.js';
	import RunningBests from './RunningBests.svelte';

	let { system }: { system: MeasurementSystem } = $props();

	const columns = [
		{ label: 'Date' },
		{ label: 'Type' },
		{ label: 'Distance', end: true },
		{ label: 'Time', end: true },
		{ label: 'Pace', end: true },
		{ label: 'Avg HR', end: true },
		{ label: 'Cadence', end: true }
	];

	const { runs, zones } = $derived(await getRunning());
	const totalDistance = $derived(sum(runs.map((run) => run.distance)));
	const totalSeconds = $derived(sum(runs.map((run) => run.movingSeconds)));
	const treadmillRuns = $derived(runs.filter((run) => run.kind === 'Treadmill'));
	const treadmillDistance = $derived(sum(treadmillRuns.map((run) => run.distance)));
	const treadmillSeconds = $derived(sum(treadmillRuns.map((run) => run.movingSeconds)));
	const averageHeartRate = $derived(
		average(runs.map((run) => run.heartRate).filter((hr) => hr != null))
	);
	const recent = $derived(runs.toReversed().slice(0, 10));
</script>

{#if runs.length === 0}
	<EmptyState
		title="No runs yet"
		description="Running activities from the last 12 months appear here."
	/>
{:else}
	<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
		<Tile label="Runs" value={formatNumber(runs.length)}>
			{#snippet detail()}{treadmillRuns.length} on a treadmill{/snippet}
		</Tile>
		<Tile label="Distance" value={formatDistance(totalDistance, system)}>
			{#snippet detail()}{formatDistance(treadmillDistance, system)} on a treadmill{/snippet}
		</Tile>
		<Tile label="Time running" value={formatDuration(totalSeconds)}>
			{#snippet detail()}{formatDuration(treadmillSeconds)} on a treadmill{/snippet}
		</Tile>
		<Tile
			label="Average pace"
			value={totalDistance > 0 ? formatPace(totalSeconds, totalDistance, system) : '-'}
		>
			{#snippet detail()}
				{averageHeartRate == null
					? 'No heart rate'
					: `${formatNumber(averageHeartRate)} bpm average`}
			{/snippet}
		</Tile>
	</div>

	<div class="mt-3 grid gap-3 md:grid-cols-2">
		<Panel title="Average pace per run (min/{distanceUnit(system)})">
			{#snippet aside()}<Legend items={RUN_SYMBOLS} />{/snippet}
			<Chart
				definition={paceChart(runs, system)}
				ariaLabel="Average pace of each run with a bar up to its top pace, faster pace higher, treadmill runs as rings, last 12 months"
				height={200}
			/>
		</Panel>

		<Panel title="Time in heart rate zones (%)">
			<Chart
				definition={zoneShareChart(zones)}
				ariaLabel="Share of running time in each heart rate zone, last 12 months"
				height={200}
			/>
		</Panel>
	</div>

	<div class="mt-3">
		<Table caption="Recent runs" {columns}>
			{#each recent as run (run.date + run.distance)}
				<tr>
					<RowHeader class="whitespace-nowrap">{formatLongDate(run.date)}</RowHeader>
					<Cell class="text-ash">{run.kind}</Cell>
					<Cell numeric>{formatDistance(run.distance, system)}</Cell>
					<Cell numeric>{formatDuration(run.movingSeconds)}</Cell>
					<Cell numeric>
						{run.distance > 0 ? formatPace(run.movingSeconds, run.distance, system) : '-'}
					</Cell>
					<Cell numeric>{orDash(run.heartRate, (hr) => `${formatNumber(hr)} bpm`)}</Cell>
					<Cell numeric>{orDash(run.cadence, (cadence) => `${formatNumber(cadence)} spm`)}</Cell>
				</tr>
			{/each}
		</Table>
	</div>

	<div class="mt-3">
		<RunningBests {system} />
	</div>
{/if}
