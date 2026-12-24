<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
	// de keuzes in het menu: value gaat naar de URL, label zie je op het scherm
	const options = [
		{ value: '2d', label: 'Past 2 days' },
		{ value: '7d', label: 'Past 7 days' },
		{ value: '30d', label: 'Past 30 days' },
		{ value: '90d', label: 'Past 90 days' },
		{ value: '1y', label: 'Past year' }
	];

	// de gekozen optie, standaard 2 dagen
	let value = $state(page.url.searchParams.get('range') ?? '2d');

    function pick(option) {
            value = option.value;
            open = false;
            goto('?range=' + option.value, { reset: false });
    }
	// of het menu open staat, gekoppeld aan <details> via bind:open
	let open = $state(false);
	// false op de server / zonder JS, true zodra JS draait
	let enhanced = $state(false);

	// het optie-object dat bij value hoort, voor het label in de knop
	let selected = $derived(options.find((o) => o.value === value) ?? options[0]);

	// verwijzing naar het <details>-element (bind:this)
	let root;

	// $effect() draait alleen in de browser -> bewijs dat JS werkt
	$effect(() => {
		enhanced = true;
	});


	// Klik buiten de component -> dicht
	function onWindowClick(event) {
		// root.contains: zat de klik binnen het menu? zo niet, sluiten
		if (open && !root.contains(event.target)) open = false;
	}

	// Voor screenreader / tabben
	// Escape → dicht en focus terug op de knop
	function onKeydown(event) {
		if (event.key === 'Escape' && open) {
			open = false;
			// focus terug, anders is de gebruiker zijn plek op de pagina kwijt
			root.querySelector('summary').focus();
		}
	}
	  
	
</script>

<!-- luistert naar klikken en toetsen op de hele pagina, Svelte ruimt ze zelf op -->
<svelte:window onclick={onWindowClick} onkeydown={onKeydown} />

<!-- zonder JS: keuze gaat als ?range=... in de URL. Met JS: versturen tegenhouden PROGRESSIVE ENHANCEMENT-->
<form method="get" class="filter" onsubmit={(e) => enhanced && e.preventDefault()}>
	<!-- details/summary klapt open en dicht zonder JS -->
	<details bind:this={root} bind:open>
		<!-- de knop: huidige keuze + pijltje -->
		<summary>
			<span>{selected.label}</span>
			<!-- chevron van svgrepo.com, inline zodat fill via CSS werkt -->
			<svg class="chevron" viewBox="0 0 1024 1024" aria-hidden="true">
				<path
					d="M191.232 332.458667a42.709333 42.709333 0 0 1 60.330667-2.346667c26.624 24.618667 53.248 49.28 97.706666 90.794667 44.8 41.813333 105.344 98.56 138.197334 126.933333 3.328 2.901333 5.973333 4.992 7.936 6.656 6.058667-4.053333 14.122667-10.154667 26.282666-19.669333 50.432-39.424 147.498667-117.333333 248.874667-198.954667a42.666667 42.666667 0 1 1 53.504 66.432 28793.002667 28793.002667 0 0 1-249.813333 199.68c-12.373333 9.685333-23.637333 18.389333-33.493334 24.832-9.557333 6.186667-22.272 13.354667-37.546666 15.488a68.224 68.224 0 0 1-43.861334-9.088 183.381333 183.381333 0 0 1-27.690666-20.821333c-34.432-29.781333-96.64-88.064-140.629334-129.109334-44.288-41.386667-70.869333-65.92-97.450666-90.496a42.752 42.752 0 0 1-2.346667-60.330666z"
				/>
			</svg>
		</summary>

		<!-- fieldset + legend groepeert de radio's voor screenreaders -->
		<fieldset class="menu">
			<legend>Recent</legend>

			<!-- één label per optie; (option.value) is de key voor Svelte -->
			{#each options as option (option.value)}
				<label class="option">
					<!-- radio: maar één keuze tegelijk, pijltjestoetsen werken vanzelf -->
					<input
						type="radio"
						name="range"
						value={option.value}
						checked={option.value === value}
						onchange={() => pick(option)}
					/>
					<span>{option.label}</span>
					<!-- icoon vinkje, alleen zichtbaar bij de gekozen optie (zie CSS) -->
					<svg class="check" viewBox="0 0 24 24" aria-hidden="true">
						<path d="M5 12.5 10 17 19 7" />
					</svg>
				</label>
			{/each}

			<!-- Alleen zichtbaar zonder JS, met JS werkt kiezen direct -->
			{#if !enhanced}
				<button type="submit" class="apply">Toepassen</button>
			{/if}
		</fieldset>
	</details>
</form>

<style>
	/* relative: het menu (.menu) wordt hierop gepositioneerd */
	.filter {
		position: relative;
		display: inline-block;
		font: inherit;
		left: 1em;
	}

	/* de knop */
	summary {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.625rem 1.25rem;
		border:  1px solid var(--component-outline);
		border-radius: 0.875rem;
		background: var(--background-button);
		color: var(--text-color);
		font-size: 1.125rem;
		cursor: pointer;
		list-style: none; /* standaard driehoekje weg */
		user-select: none; /* tekst niet selecteren bij snel klikken */
	}
	summary::-webkit-details-marker {
		display: none; /* driehoekje weg in Safari */
	}
	summary:hover {
		background:var(--hover-color);
	}
	/* focusrand alleen bij toetsenbord, niet bij muisklik */
	summary:focus-visible {
		outline: 2px solid #18181b;
		outline-offset: 2px;

	}

	/* vinkje: lijn i.p.v. vulling, standaard verborgen */
	.check {
		width: 1.1em;
		height: 1.1em;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		visibility: hidden;
	}
	/* toon het vinkje als de radio in dit label gekozen is */
	.option:has(input:checked) .check {
		visibility: visible;
	}

	/* pijltje: gevulde vorm, dus fill */
	.chevron {
		width: 1em;
		height: 1em;
		fill: #71717a;
		transition: rotate 0.15s;
	}
	/* pijltje omdraaien als het menu open is */
	details[open] .chevron {
		rotate: 180deg;
	}

	/* het uitklapmenu, zweeft onder de knop */
	.menu {
		position: absolute;
		top: calc(100% + 0.5rem);
		left: 0;
		z-index: 10; /* boven de grafieken */
		min-width: 16rem;
		padding: 0.5rem;
		border: 1px solid var(--component-outline);
		border-radius: 0.875rem;
		background: var(--component-background);
		box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
	}

	/* grijze kop boven de opties */
	legend {
		/* legend in een absolute fieldset: float zet hem netjes binnen het vak */
		float: left;
		width: 100%;
		padding: 0.5rem 0.75rem;
		background: var(--component-background);
		color: var(--text-color);
		font-size: 0.95rem;
	}

	/* één regel in het menu: tekst links, vinkje rechts */
	.option {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem 0.75rem;
		border-radius: 0.5rem;
		font-size: 1.125rem;
		background: var(--background-button);
		cursor: pointer;
	}
	/* highlight bij hover en bij toetsenbordfocus op de radio */
	.option:hover,
	.option:has(input:focus-visible) {
		background: var(--hover-color);
	}

	/* Radio visueel verbergen, maar bereikbaar houden voor toetsenbord/screenreader */
	.option input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	/* Toepassen-knop (alleen zonder JS) */
	.apply {
		width: 100%;
		margin-top: 0.5rem;
		padding: 0.6rem;
		border: 0;
		border-radius: 0.5rem;
		background: var(--background-button);
		color: var(--text-color);
		font: inherit; /* buttons erven het lettertype niet vanzelf */
		cursor: pointer;
	}

	/* geen draai-animatie voor wie minder beweging wil */
	@media (prefers-reduced-motion: reduce) {
		.chevron {
			transition: none;
		}
	}
</style>
