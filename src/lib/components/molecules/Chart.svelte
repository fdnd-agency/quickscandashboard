<script>
	import Chart from 'chart.js/auto';
	import { themeColors } from '#lib/chart-theme.js';

	let { title, chartLabels, chartData, dataLabel, chartType } = $props();

	let canvas = $state();
	// wordt true zodra de grafiek getekend is → dan verbergen we de tabel visueel
	let ready = $state(false);

	// pie en doughnut gedragen zich anders dan line en bar
	const isCircular = $derived(chartType === 'pie' || chartType === 'doughnut');

	// voor de fallback-tabel: totaal (voor percentages) en hoogste waarde (voor balkbreedte)
	const total = $derived(chartData.reduce((a, b) => a + b, 0) || 1);
	const max = $derived(Math.max(...chartData, 0) || 1);

	// Grafiek tekenen. $effect draait alleen in de browser, dus alleen als JavaScript werkt.
	// Hij draait opnieuw (en tekent de grafiek opnieuw) als de data of het thema verandert.
	$effect(() => {
		if (!canvas) return;

		const { text, grid, background, palette } = themeColors.current;
		const data = $state.snapshot(chartData);

		// kleur van de tekst en de gridlijnen
		Chart.defaults.color = text;
		Chart.defaults.borderColor = grid;

		const chart = new Chart(canvas, {
			type: chartType,
			data: {
				labels: $state.snapshot(chartLabels),
				datasets: [
					{
						label: dataLabel,
						data,
						// taart: één kleur per punt (het palet loopt rond), anders één kleur
						backgroundColor: isCircular
							? data.map((_, i) => palette[i % palette.length])
							: palette[0],
						// taart: rand in de achtergrondkleur, zodat de punten los van elkaar lijken
						borderColor: isCircular ? background : palette[0],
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

		ready = true;

		// wordt uitgevoerd vóór de volgende run en bij het verwijderen van het component
		return () => chart.destroy();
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
