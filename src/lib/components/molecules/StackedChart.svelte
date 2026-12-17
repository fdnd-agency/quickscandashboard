<script>
	import Chart from 'chart.js/auto';
	import { themeColors, applyThemeColors } from '#lib/chart-theme.js';

	// datasets: [{ label: 'Goed', data: [3, 5, 2] }, { label: 'Fout', data: [1, 0, 4] }]
	// horizontal: true → balken liggen (indexAxis 'y')
	let { title, chartLabels, datasets, horizontal = false } = $props();

	let canvas = $state();
	// wordt true zodra de grafiek getekend is → dan verbergen we de tabel visueel
	let ready = $state(false);

	// $state.raw: Svelte volgt alleen of er een grafiek is, niet alles wat Chart.js erin verandert
	let chart = $state.raw();

	// totaal per categorie (één gestapelde balk), voor de fallback-tabel
	const totals = $derived(
		chartLabels.map((_, i) => datasets.reduce((sum, set) => sum + (set.data[i] ?? 0), 0))
	);

	// 1. Grafiek aanmaken. $effect draait alleen in de browser, dus alleen als JavaScript werkt.
	$effect(() => {
		if (!canvas) return;

		const instance = new Chart(canvas, {
			type: 'bar',
			data: {
				labels: $state.snapshot(chartLabels),
				datasets: $state.snapshot(datasets).map(({ label, data }) => ({ label, data }))
			},
			options: {
				animation: !matchMedia('(prefers-reduced-motion: reduce)').matches,
				indexAxis: horizontal ? 'y' : 'x',
				// stacked op beide assen zorgt dat de datasets op elkaar gestapeld worden
				scales: {
					x: { stacked: true },
					y: { stacked: true, beginAtZero: true }
				},
				plugins: {
					legend: { display: true },
					tooltip: { mode: 'index', intersect: false }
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

		// één kleur per dataset, het palet loopt rond bij meer datasets dan kleuren
		chart.data.datasets.forEach((dataset, i) => {
			dataset.backgroundColor = colors.palette[i % colors.palette.length];
		});

		applyThemeColors(chart, colors);
	});
</script>

<article class="wrapper">
	<h2>{title}</h2>
	<canvas bind:this={canvas} hidden={!ready} aria-hidden="true"></canvas>
	<table class:visually-hidden={ready}>
		<caption>{title}</caption>
		<thead>
			<tr>
				<th scope="col">Categorie</th>
				{#each datasets as set}
					<th scope="col">{set.label}</th>
				{/each}
				<th scope="col">Totaal</th>
			</tr>
		</thead>
		<tbody>
			{#each chartLabels as label, i}
				<tr>
					<th scope="row">{label}</th>
					{#each datasets as set}
						<td>{set.data[i] ?? 0}</td>
					{/each}
					<td>{totals[i]}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</article>

<style>
	article.wrapper {
		padding: var(--spacing-16px);
		background: var(--component-background);
		color: var(--text-color);
		border: solid var(--component-outline) 2px;
		border-radius: 1em;
		width: 500px;
		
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
		padding: var(--spacing-4px) var(--spacing-8px) var(--spacing-4px) 0;
		text-align: left;
		font-weight: 400;
		border-bottom: 1px solid var(--component-outline);
	}

	thead th {
		font-weight: 500;
	}
</style>
