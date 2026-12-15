<script>
	import Sidebar from '#lib/components/organisms/sidebar-page.svelte';
	import Header from '#lib/components/molecules/header.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/styles/stylesheet.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Coding The Curbs Dashboard</title>
</svelte:head>
<Header />
<Sidebar />

<main>
	{@render children()}
</main>

<style>
	:global(body:has(.collapsible-menu :checked)) {
		main {
			margin-left: var(--sidebar-width-collapsed);
		}
	}

	main {
		min-height: 100vh;
		display: grid;
		place-items: center;
		margin-left: var(--sidebar-width);
		padding: var(--spacing-23px);
		transition: margin-left 0.2s;
	}
</style>
