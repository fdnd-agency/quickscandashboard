<script>
	import sidebar from '#lib/assets/Sidebar.svg';
	import { page } from '$app/state';
</script>

<header>
	<label for="menu"><img src={sidebar} alt="Menu in- of uitklappen" /></label>
    <hr />
    <h1>{page.url.pathname.split('/').at(-1)}</h1>
	<!-- in een grote string/route elke keer als een"/" word gevonden word de string opgesplitst de .at(-1) selecteerd de laatste split/item in de array.
    (de array begint altijd bij 0 bij -1 loopt het naar de laatste -2 de een na laatste) -->

</header>

<style>
    header {
        height: 3rem;
        margin-bottom: 1rem;
        margin-left: var(--sidebar-width);
        border-bottom: 1px solid var(--component-outline);
        transition: margin-left .2s;
        display: flex;
        align-items: center;
    }

	/* Sidebar ingeklapt: header schuift mee naar de smalle sidebar */
	:global(body:has(#menu:checked)) header {
		margin-left: var(--sidebar-width-collapsed);
	}
		h1 {
		font-size: var(--text-size-m);
		margin-left: var(--spacing-16px);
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

	label:hover {
		background-color: var(--hover-color);
	}

    hr {
        width: 1px;
        height: 1.1rem;
        border: none;
        background-color: var(--component-outline);

    }
</style>
