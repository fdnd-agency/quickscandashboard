<script>
	import Chart from '#lib/components/molecules/Chart.svelte';
	import StackedChart from '#lib/components/molecules/StackedChart.svelte';

	let { data } = $props();
</script>

<section>
	<!-- labels en datasets komen uit groupRows() in +page.server.js -->
	<StackedChart
		title="Status per plek activiteit"
		chartLabels={data.stacked.labels}
		datasets={data.stacked.datasets}
	/>

	<Chart
		chartType="bar"
		title="voertuigtypes"
		chartLabels={data.vehicleType}
		chartData={data.vehicleAmount}
		dataLabel="Soorten voertuigtypes"
	/>

	<Chart
		chartType="bar"
		title="Transporttypes"
		chartLabels={data.transportType}
		chartData={data.transportAmount}
		dataLabel="Soorten transporttypes"
	/>

	<Chart
		chartType="pie"
		title="Activiteit"
		chartLabels={data.activityType}
		chartData={data.activityAmount}
		dataLabel="Soorten activiteiten"
	/>

	<Chart
		chartType="bar"
		title="Locatie Activiteit"
		chartLabels={data.activityLocationType}
		chartData={data.activityLocationAmount}
		dataLabel="Locaties activiteiten"
	/>

	<Chart
		chartType="pie"
		title="Hinder"
		chartLabels={data.hinderType}
		chartData={data.hinderAmount}
		dataLabel="soorten hinder"
	/>

	<Chart
		chartType="pie"
		title="Status plek"
		chartLabels={data.statusType}
		chartData={data.statusAmount}
		dataLabel="Status plek"
	/>
</section>

<style>
	section {
		display: flex;
		flex-wrap: wrap;
		gap: 1em;
	}
</style>
