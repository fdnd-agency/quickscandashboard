<script>
	import sidebar from '#lib/assets/Sidebar.svg?raw';
	import { page } from '$app/state';
	import DarkLightSwitch from '#lib/components/atoms/light-dark-switch.svelte';

	const pageNames = {
		overview: 'Overview',
		trends: 'Trends',
		daydetail: 'Day detail',
		locations: 'Locations',
		groups: 'Groups',
		selections: 'Selections',
		quickscan: 'Quickscan'
	};

	const slug = $derived(page.url.pathname.split('/').at(-1));
	const pageName = $derived(pageNames[slug] ?? 'Dashboard');
</script>

<svelte:head>
	<title>{pageName} - Coding The Curbs Dashboard</title>
</svelte:head>

<header>
	<section>
		<label for="menu">
			{@html sidebar}
			<span class="visually-hidden">Menu in- of uitklappen</span>
		</label>

		<h1>{pageName}</h1>
    </section>
	<!-- in een grote string/route elke keer als een"/" word gevonden word de string opgesplitst de .at(-1) selecteerd de laatste split/item in de array.
    (de array begint altijd bij 0 bij -1 loopt het naar de laatste -2 de een na laatste) -->
	<DarkLightSwitch />
</header>

<style>
	header {
	    display: flex;
		height: 3rem;
		margin-left: var(--sidebar-width);
		border-bottom: 1px solid var(--component-outline);
		transition: margin-left 0.2s;
		display: flex;
		align-items: center;
		place-content: start space-between;
		background: var(--component-background);
		gap: 1em;

		section {
		    display: flex;
		    align-items: center;
		}
	}





	/* Sidebar ingeklapt: header schuift mee naar de smalle sidebar */
	:global(body:has(#menu:checked)) header {
		margin-left: var(--sidebar-width-collapsed);
	}

	h1 {
		font-size: var(--text-size-m);
		line-height: 1;
		padding-left: var(--spacing-16px);
		border-left: 1px solid var(--component-outline);
		color: var(--text-color);
		font-weight: 300;
	}

	label {
		display: inline-flex;
		align-items: center;
		margin: var(--spacing-8px);
		padding: var(--spacing-8px);
		border-radius: var(--border-radius);
		cursor: pointer;
		transition: background-color 0.15s;
	}

	/* Inline SVG met currentColor: krijgt de tekstkleur en volgt zo het thema.
	   :global is nodig omdat {@html} buiten de scoped CSS van Svelte valt. */
	label :global(svg) {
		width: 20px;
		height: 20px;
	}

	label:hover {
		background-color: var(--hover-color);
	}
</style>
