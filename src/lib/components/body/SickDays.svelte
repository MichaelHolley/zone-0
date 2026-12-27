<script lang="ts">
	import CaretLeftIcon from 'phosphor-svelte/lib/CaretLeftIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import Cell from '#lib/components/Cell.svelte';
	import Panel from '#lib/components/Panel.svelte';
	import RowHeader from '#lib/components/RowHeader.svelte';
	import Table from '#lib/components/Table.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import {
		formatDateRange,
		formatLongDate,
		formatMonth,
		formatNumber,
		formatWeekday,
		utcDate
	} from '#lib/format.js';
	import { getSickDays, setSickDay } from '#lib/remote/sick-days.remote.js';

	let { today, firstDayOfWeek }: { today: string; firstDayOfWeek: number } = $props();

	const columns = [{ label: 'Sickness' }, { label: 'Length', end: true }];
	const monthButton =
		'flex size-11 items-center justify-center rounded-full transition-colors enabled:hover:bg-mist disabled:text-line-strong';

	const sickDays = $derived(await getSickDays());
	const sicknesses = $derived(sickDays.lastYear.sicknesses);
	const longest = $derived(Math.max(0, ...sicknesses.map((sickness) => sickness.days)));

	let monthOffset = $state(0);
	let failedDate = $state<string | null>(null);

	const month = $derived.by(() => {
		const current = utcDate(today);
		return new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + monthOffset, 1));
	});
	const firstColumn = $derived(((month.getUTCDay() - firstDayOfWeek + 7) % 7) + 1);
	const weekdays = $derived(
		Array.from({ length: 7 }, (_, index) => formatWeekday(dayOf(month, index + 9 - firstColumn)))
	);

	const calendar = $derived.by(() => {
		const sick = new Set(sickDays.days);
		const isSick = (day: number) => sick.has(isoDate(dayOf(month, day)));
		const length = new Date(
			Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)
		).getUTCDate();

		return Array.from({ length }, (_, index) => {
			const day = index + 1;
			return {
				day,
				date: isoDate(dayOf(month, day)),
				sick: isSick(day),
				starts: !isSick(day - 1),
				ends: !isSick(day + 1)
			};
		});
	});

	function dayOf(month: Date, day: number) {
		return new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), day));
	}

	const isoDate = (date: Date) => date.toISOString().slice(0, 10);
	const dayUnit = (days: number) => (days === 1 ? 'day' : 'days');

	async function setSick(date: string, sick: boolean) {
		failedDate = null;

		try {
			await setSickDay({ date, sick }).updates(
				getSickDays().withOverride((current) => ({
					...current,
					days: sick ? [...current.days, date] : current.days.filter((day) => day !== date)
				}))
			);
		} catch {
			failedDate = date;
		}
	}
</script>

<div class="grid gap-1 lg:grid-cols-3">
	<Panel class="lg:col-span-2">
		<div class="mb-4 flex items-center justify-between gap-4">
			<h3 class="text-base font-bold" aria-live="polite">{formatMonth(month)}</h3>
			<div class="-my-2 -mr-2 flex">
				<button
					type="button"
					aria-label="Previous month"
					onclick={() => monthOffset--}
					class={monthButton}
				>
					<CaretLeftIcon size={18} weight="bold" />
				</button>
				<button
					type="button"
					aria-label="Next month"
					disabled={monthOffset === 0}
					onclick={() => monthOffset++}
					class={monthButton}
				>
					<CaretRightIcon size={18} weight="bold" />
				</button>
			</div>
		</div>

		<div aria-hidden="true" class="grid grid-cols-7 pb-2 text-center text-[13px] text-ash">
			{#each weekdays as weekday (weekday)}<span>{weekday}</span>{/each}
		</div>
		<ul class="grid grid-cols-7 gap-y-1">
			{#each calendar as cell (cell.date)}
				<li style:grid-column-start={cell.day === 1 ? firstColumn : undefined}>
					<button
						type="button"
						aria-pressed={cell.sick}
						aria-label="Sick on {formatLongDate(cell.date)}"
						aria-current={cell.date === today ? 'date' : undefined}
						disabled={cell.date > today}
						onclick={() => setSick(cell.date, !cell.sick)}
						class={[
							'relative flex h-11 w-full items-center justify-center text-sm font-semibold tabular-nums transition-colors focus-visible:z-1 disabled:font-normal disabled:text-line-strong',
							cell.sick ? 'bg-ink text-white' : 'enabled:hover:bg-mist',
							(!cell.sick || cell.starts) && 'rounded-l-slab',
							(!cell.sick || cell.ends) && 'rounded-r-slab'
						]}
					>
						{cell.day}
						{#if cell.date === today}
							<span class="absolute bottom-1.5 h-0.5 w-4 bg-amber"></span>
						{/if}
					</button>
				</li>
			{/each}
		</ul>

		{#if failedDate}
			<p role="alert" class="mt-3 text-sm text-bad">
				{formatLongDate(failedDate)} was not saved. Try again.
			</p>
		{/if}
	</Panel>

	<div class="grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
		<Tile label="Sicknesses" value={formatNumber(sicknesses.length)}>
			{#snippet detail()}Consecutive sick days count as one{/snippet}
		</Tile>
		<Tile label="Sick days" value={formatNumber(sickDays.lastYear.sickDays)} />
		<Tile
			label="Longest sickness"
			value={longest ? formatNumber(longest) : '-'}
			unit={longest ? dayUnit(longest) : undefined}
		/>
	</div>
</div>

{#if sicknesses.length > 0}
	<div class="mt-1">
		<Table {columns}>
			{#each sicknesses as sickness (sickness.start)}
				<tr>
					<RowHeader>{formatDateRange(sickness.start, sickness.end)}</RowHeader>
					<Cell numeric>{formatNumber(sickness.days)} {dayUnit(sickness.days)}</Cell>
				</tr>
			{/each}
		</Table>
	</div>
{/if}
