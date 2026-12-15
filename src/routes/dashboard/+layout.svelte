<script>
	import Sidebar from '#lib/components/organisms/sidebar-page.svelte';
	import Filter from '#lib/components/organisms/filter-page.svelte';
	import Header from '#lib/components/organisms/header.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/styles/stylesheet.css';

	import { page } from '$app/state';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Coding The Curbs Dashboard</title>
</svelte:head>

<Header />

<Sidebar />

<Filter />

<main>
	{@render children()}
</main>

<style>
	:global(body:has(.collapsible-menu :checked)) {
		main {
			margin-left: 75px;
		}
	}

	main {
		min-height: 100vh;
		display: grid;
		place-items: center;
		margin-left: 275px;
		transition: margin-left 0.2s;
	}
</style>
