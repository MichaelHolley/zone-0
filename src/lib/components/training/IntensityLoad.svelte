<script lang="ts">
	import { Chart } from '@tanstack/charts/svelte';
	import { formatNumber, orDash } from '#lib/format.js';
	import { getIntensityAndLoad } from '#lib/remote/training.remote.js';
	import { SPORT_LABEL } from '#lib/sport.js';
	import {
		EFFECTS,
		ZONES,
		effectChart,
		intensityChart,
		loadChart,
		sportLegend,
		zonesChart
	} from './charts.js';
	import Legend from '#lib/components/Legend.svelte';
	import Panel from '#lib/components/Panel.svelte';

	const data = $derived(await getIntensityAndLoad());

	const HEIGHT = 180;
</script>

<div class="grid gap-1 md:grid-cols-2 lg:grid-cols-3">
	<Panel title="Training load" class="col-span-full">
		{#snippet aside()}<Legend items={sportLegend(data.load)} />{/snippet}
		<div class="grid items-center gap-x-10 gap-y-4 lg:grid-cols-[2fr_1fr]">
			<Chart
				definition={loadChart(data.load)}
				ariaLabel="Weekly training load by sport, last 12 months"
				height={HEIGHT}
			/>
			{#if data.recentLoad.length > 0}
				<table class="w-full text-sm">
					<caption class="sr-only">Training load of the last 7 days and a usual week</caption>
					<thead class="text-[13px] text-ash">
						<tr class="border-b border-line">
							<th scope="col" class="py-1.5 text-left font-normal">Sport</th>
							<th scope="col" class="py-1.5 text-right font-normal">Last 7 days</th>
							<th scope="col" class="py-1.5 text-right font-normal">Usual week</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-line">
						{#each data.recentLoad as { sport, last7Days, usualWeek } (sport)}
							<tr>
								<th scope="row" class="py-1.5 text-left font-medium">{SPORT_LABEL[sport]}</th>
								<td class="py-1.5 text-right tabular-nums">{formatNumber(last7Days)}</td>
								<td class="py-1.5 text-right tabular-nums">
									{orDash(usualWeek || null, formatNumber)}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}
		</div>
		<p class="mt-3 text-[13px] text-ash">
			Minutes in each heart rate zone times the zone number (1 to 5). A usual week is the average of
			the 4 weeks before the last 7 days. Heart rate understates heavy lifting, so compare within a
			sport.
		</p>
	</Panel>

	<Panel title="Heart rate time in zone" class="md:col-span-2 lg:col-span-1">
		{#snippet aside()}<Legend items={ZONES} />{/snippet}
		<Chart
			definition={zonesChart(data.zones)}
			ariaLabel="Weekly hours in heart rate zones, last 12 months"
			height={HEIGHT}
		/>
	</Panel>

	<Panel title="Intensity minutes">
		<Chart
			definition={intensityChart(data.intensity)}
			ariaLabel="Weekly intensity minutes against goal, last 12 months"
			height={HEIGHT}
		/>
	</Panel>

	<Panel title="Training effect">
		{#snippet aside()}<Legend items={EFFECTS} />{/snippet}
		<Chart
			definition={effectChart(data.trainingEffect)}
			ariaLabel="Average aerobic and anaerobic training effect per week, last 12 months"
			height={HEIGHT}
		/>
	</Panel>
</div>
