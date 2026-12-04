<script>
	import sidebar from '#lib/assets/Sidebar.svg';
</script>

<header>
	<label for="menu"><img src={sidebar} alt="Menu in- of uitklappen" /></label>
    <hr />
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