<script>
	import FilterPeriode from '#lib/components/molecules/filter-periode.svelte';
	import FilterDatum from '#lib/components/molecules/filter-datum.svelte';
</script>

<section>
    <FilterPeriode />
    <FilterDatum />
</section>

<style>
    section {
        background: var(--component-background);
        color: var(--text-color);
        padding: 1em 2em;
    }

    :global(body:has(.collapsible-menu :checked)) {
		section {
			margin-left: 50px;
		}
       }
	
	section {
		display: flex;
		place-items: start;
		margin-left: 250px;
		transition: margin-left .2s;
	}
    
</style>
