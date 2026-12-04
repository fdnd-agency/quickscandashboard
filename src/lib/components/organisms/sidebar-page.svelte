<script>
	import { page } from '$app/state';

	// Geïmporteerde favicons
	import daydetail from '#lib/assets/daydetail.svg';
	import groups from '#lib/assets/groups.svg';
	import locations from '#lib/assets/locations.svg';
	import overview from '#lib/assets/overview.svg';
	import scans from '#lib/assets/scans.svg';
	import selector from '#lib/assets/selector.svg';
	import support from '#lib/assets/support.svg';
	import trends from '#lib/assets/trends.svg';
	import logoctc from '#lib/assets/logo-ctc.svg';
	import logominctc from '#lib/assets/logo-min-ctc.svg';

	let { data } = $props();
</script>

<div class="collapsible-menu">
	<nav class="menu-content" id="side-menu">
		<div class="logodiv">
			<a href="/dashboard">
				<img
					src={logoctc}
					alt="coding the curbs"
					class="logo"
					height="32"
					width="93.45"
					fetchpriority="high"
				/>
				<img src={logominctc} alt="" class="logo-min" height="32" width="22.4" />
			</a>
		</div>

		<div class="data-insights">
			<h2>Data & Insights</h2>
			<ul class="data-insights-list">
				<!-- aria-current markeert de actieve pagina voor screenreaders én voor de highlight in CSS -->
				<li>
					<a
						href="/dashboard/overview"
						aria-current={page.url.pathname === '/dashboard/overview' ? 'page' : undefined}
						><img src={overview} alt="" /><span>Overview</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/trends"
						aria-current={page.url.pathname === '/dashboard/trends' ? 'page' : undefined}
						><img src={trends} alt="" /><span>Trends</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/daydetail"
						aria-current={page.url.pathname === '/dashboard/daydetail' ? 'page' : undefined}
						><img src={daydetail} alt="" /><span>Day detail</span></a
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
						><img src={locations} alt="" /><span>Locations</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/groups"
						aria-current={page.url.pathname === '/dashboard/groups' ? 'page' : undefined}
						><img src={groups} alt="" /><span>Groups</span></a
					>
				</li>
				<li>
					<a
						href="/dashboard/selections"
						aria-current={page.url.pathname === '/dashboard/selections' ? 'page' : undefined}
						><img src={selector} alt="" /><span>Selections</span></a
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
						><img src={scans} alt="" /><span>Quickscan</span></a
					>
				</li>
			</ul>
		</div>

		<div class="profile">
			<ul class="profile-list">
				<li><a href="/dashboard/support"><img src={support} alt="" /><span>Support</span></a></li>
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
		.logo {
			opacity: 0;
		}
		.logo-min {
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
		transition: width .2s;
		overflow: hidden;

	}

	.logo {
		padding: var(--spacing-16px) var(--spacing-16px);
	}

	.logo-min {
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
		transition: opacity .2s;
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

	li img {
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

	.logo,
	.logo-min {
		grid-area: 1 / 1;
		transition: opacity .2s;
	}

</style>
