<script>
	import { page } from '$app/state';

	// Icons en logo's als tekst (?raw), zodat ze inline in de HTML komen
	// en via currentColor de tekstkleur van het thema krijgen
	import daydetail from '#lib/assets/daydetail.svg?raw';
	import groups from '#lib/assets/groups.svg?raw';
	import locations from '#lib/assets/locations.svg?raw';
	import overview from '#lib/assets/overview.svg?raw';
	import scans from '#lib/assets/scans.svg?raw';
	import selector from '#lib/assets/selector.svg?raw';
	import support from '#lib/assets/support.svg?raw';
	import trends from '#lib/assets/trends.svg?raw';
	import logo from '#lib/assets/logo-ctc.svg?raw';
	import logoMin from '#lib/assets/logo-min-ctc.svg?raw';
</script>

<div class="collapsible-menu">
	<nav class="menu-content" id="side-menu">
		<div class="logodiv">
			<a href="/dashboard">{@html logo}{@html logoMin}</a>
		</div>

		<div class="data-insights">
			<h2>Data & Insights</h2>
			<ul class="data-insights-list">
				<!-- aria-current markeert de actieve pagina voor screenreaders én voor de highlight in CSS -->
				<li>
					<a
						href="/dashboard/overview"
						aria-current={page.url.pathname === '/dashboard/overview' ? 'page' : undefined}
						>{@html overview}<span>Overview</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/trends"
						aria-current={page.url.pathname === '/dashboard/trends' ? 'page' : undefined}
						>{@html trends}<span>Trends</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/daydetail"
						aria-current={page.url.pathname === '/dashboard/daydetail' ? 'page' : undefined}
						>{@html daydetail}<span>Day detail</span></a
					>
				</li>
			</ul>
		</div>

		<div class="manage">
			<h2>Manage</h2>
			<ul class="manage-list">
				<li>
					<a
						href="/dashboard/locations"
						aria-current={page.url.pathname === '/dashboard/locations' ? 'page' : undefined}
						>{@html locations}<span>Locations</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/groups"
						aria-current={page.url.pathname === '/dashboard/groups' ? 'page' : undefined}
						>{@html groups}<span>Groups</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/selections"
						aria-current={page.url.pathname === '/dashboard/selections' ? 'page' : undefined}
						>{@html selector}<span>Selections</span></a
					>
				</li>
			</ul>
		</div>

		<div class="quickscan">
			<h2>Quickscan</h2>
			<ul class="quickscan-list">
				<li>
					<a
						href="/dashboard/quickscan"
						aria-current={page.url.pathname === '/dashboard/quickscan' ? 'page' : undefined}
						>{@html scans}<span>Quickscan</span></a
					>
				</li>
			</ul>
		</div>

		<div class="profile">
			<ul class="profile-list">
				<li><a href="/dashboard/support">{@html support}<span>Support</span></a></li>
				<li><a href="/dashboard/profiel"><span>Profiel</span></a></li>
			</ul>
		</div>
	</nav>

	<input id="menu" class="visually-hidden" type="checkbox" />
</div>

<style>
	.collapsible-menu {
		height: 100%;
		position: fixed;
		top: 0;
		left: 0;
		display: flex;
	}

	.collapsible-menu:has(:checked) {
		.menu-content {
			width: var(--sidebar-width-collapsed);
		}
		:global(.logo) {
			opacity: 0;
		}
		:global(.logo-min) {
			opacity: 1;
		}

		h2,
		span {
			opacity: 0;
		}
	}

	.menu-content {
		background-color: var(--component-background);
		color: var(--text-color);
		display: flex;
		flex-direction: column;
		height: 100%;
		width: var(--sidebar-width);
		border-right: 1px solid var(--component-outline);
		transition: width 0.2s;
		overflow: hidden;
	}

	/* Logo's zijn inline SVG's met currentColor, net als de icons.
	   :global is nodig omdat {@html} buiten de scoped CSS van Svelte valt. */
	.logodiv :global(:is(.logo, .logo-min)) {
		grid-area: 1 / 1;
		height: 2rem;
		width: auto;
		transition: opacity 0.2s;
	}

	.logodiv :global(.logo) {
		padding: var(--spacing-16px);
	}

	.logodiv :global(.logo-min) {
		padding: var(--spacing-16px) 12px;
		opacity: 0;
	}

	.data-insights,
	.manage,
	.quickscan,
	.profile {
		padding: var(--spacing-8px);
	}

	h2 {
		font-size: var(--text-size-s);
		font-weight: 500;
		padding: 0 var(--spacing-8px);
		margin: 0 0 var(--spacing-8px);
		opacity: 0.6;
	}

	span {
		font-size: var(--text-size-s);
	}

	h2,
	span {
		white-space: nowrap;
		transition: opacity 0.2s;
	}

	ul {
		list-style: none;
	}

	a {
		text-decoration: none;
	}

	li a {
		display: flex;
		align-items: center;
		gap: var(--spacing-8px);
		font-weight: 400;
		padding: var(--spacing-4px) var(--spacing-8px);
	}

	li a[aria-current='page'] {
		background-color: var(--active-state);
		border-radius: var(--border-radius);
	}

	a:hover {
		background-color: var(--active-state);
		border-radius: var(--border-radius);
	}

	/* Inline SVG-icons. De SVG-bestanden gebruiken currentColor, dus ze krijgen
	   de tekstkleur van de link en wisselen vanzelf mee met het thema.
	   :global is nodig omdat {@html} buiten de scoped CSS van Svelte valt. */
	li a :global(svg) {
		width: 15px;
		height: 15px;
		flex-shrink: 0;
	}

	.profile {
		margin-top: auto;
	}

	.logodiv a {
		display: grid;
	}
</style>
