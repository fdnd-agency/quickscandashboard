<script>
	import Chart from 'chart.js/auto';
	import { themeColors, applyThemeColors } from '#lib/chart-theme.js';

	let { title, chartLabels, chartData, dataLabel, chartType } = $props();

	let canvas = $state();
	// wordt true zodra de grafiek getekend is → dan verbergen we de tabel visueel
	let ready = $state(false);

	// $state.raw: Svelte volgt alleen of er een grafiek is, niet alles wat Chart.js erin verandert
	let chart = $state.raw();

	// pie en doughnut gedragen zich anders dan line en bar
	const isCircular = $derived(chartType === 'pie' || chartType === 'doughnut');

	// voor de fallback-tabel: totaal (voor percentages) en hoogste waarde (voor balkbreedte)
	const total = $derived(chartData.reduce((a, b) => a + b, 0) || 1);
	const max = $derived(Math.max(...chartData, 0) || 1);

	// 1. Grafiek aanmaken. $effect draait alleen in de browser, dus alleen als JavaScript werkt.
	$effect(() => {
		if (!canvas) return;

		const instance = new Chart(canvas, {
			type: chartType,
			data: {
				labels: $state.snapshot(chartLabels),
				datasets: [
					{
						label: dataLabel,
						data: $state.snapshot(chartData),
						borderWidth: isCircular ? 2 : undefined,
						tension: isCircular ? undefined : 0.4,
						pointStyle: isCircular ? undefined : false
					}
				]
			},
			options: {
				animation: !matchMedia('(prefers-reduced-motion: reduce)').matches,
				plugins: {
					legend: { display: isCircular }
				}
			}
		});

		chart = instance;
		ready = true;

		// wordt uitgevoerd vóór de volgende run en bij het verwijderen van het component
		return () => instance.destroy();
	});

	// 2. Kleuren zetten. Draait opnieuw bij elke themawissel, de grafiek zelf blijft staan.
	$effect(() => {
		if (!chart) return;

		const colors = themeColors.current;
		const [dataset] = chart.data.datasets;

		if (isCircular) {
			// één kleur per taartpunt, het palet loopt rond bij meer punten dan kleuren
			dataset.backgroundColor = dataset.data.map(
				(_, i) => colors.palette[i % colors.palette.length]
			);
			// rand in de achtergrondkleur, zodat de punten los van elkaar lijken
			dataset.borderColor = colors.background;
		} else {
			dataset.backgroundColor = colors.palette[0];
			dataset.borderColor = colors.palette[0];
		}

		applyThemeColors(chart, colors);
	});
</script>

<article class="wrapper">
	<h2>{title}</h2>
	<canvas bind:this={canvas} hidden={!ready} aria-hidden="true"></canvas>
	<table class:visually-hidden={ready}>
		<caption>{dataLabel}</caption>
		<thead>
			<tr>
				<th scope="col">Categorie</th>
				<th scope="col">Waarde</th>
			</tr>
		</thead>
		<tbody>
			{#each chartLabels as label, i}
				<tr>
					<th scope="row">{label}</th>
					<td>
						<div class="bar-row">
							<span
								class="bar"
								style:width="{(chartData[i] / max) * 100}%"
								style:background="var(--chart-{isCircular ? (i % 5) + 1 : 1})"
							></span>
							<span>
								{chartData[i]}
								{#if isCircular}({Math.round((chartData[i] / total) * 100)}%){/if}
							</span>
						</div>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</article>

<style>
	/* chart styling */

	article.wrapper {
		padding: var(--spacing-16px);
		background: var(--component-background);
		color: var(--text-color);
		border: solid var(--component-outline) 2px;
		border-radius: 1em;

		h2 {
			margin: 0;
			padding-bottom: var(--spacing-8px);
			font-size: var(--text-size-s);
			font-weight: 500;
		}
	}

	/* fallback-tabel */
	table {
		width: 100%;
		border-collapse: collapse;
	}

	caption {
		text-align: left;
		padding-bottom: var(--spacing-8px);
		opacity: 0.8;
	}

	th,
	td {
		padding: var(--spacing-4px) 0;
		text-align: left;
		font-weight: 400;
		border-bottom: 1px solid var(--component-outline);
	}

	thead th {
		font-weight: 500;
	}

	td {
		width: 70%;
	}

	.bar-row {
		display: flex;
		align-items: center;
		gap: var(--spacing-8px);
	}

	.bar {
		display: block;
		height: 0.75em;
		min-width: 2px;
		border-radius: var(--border-radius);
	}
</style>
