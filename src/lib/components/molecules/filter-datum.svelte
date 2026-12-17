<script>
	import '#lib/styles/stylesheet.css';

	// De standaardwaarden, ook gebruikt voor de reset
	const standaardVan = '2026-12-09';
	const standaardTot = '2026-12-15';

	// De huidige waarden van de twee datumvelden
	let van = $state(standaardVan);
	let tot = $state(standaardTot);

	// Zet een getal om naar tekst met minimaal twee cijfers (9 wordt '09')
	function maakTweeCijfers(getal) {
		var tekst = String(getal);

		if (tekst.length === 1) {
			tekst = '0' + tekst;
		}

		return tekst;
	}

	// Verschuift een datum (tekst zoals '2026-12-09') met een aantal dagen
	// en geeft de nieuwe datum terug als tekst in hetzelfde formaat
	function verschuifDatum(datumTekst, aantalDagen) {
		var datum = new Date(datumTekst + 'T00:00:00Z');
		var huidigeDag = datum.getUTCDate();
		var nieuweDag = huidigeDag + aantalDagen;
		datum.setUTCDate(nieuweDag);

		var jaar = datum.getUTCFullYear();
		var maandNummer = datum.getUTCMonth() + 1;
		var dagNummer = datum.getUTCDate();

		var maandTekst = maakTweeCijfers(maandNummer);
		var dagTekst = maakTweeCijfers(dagNummer);

		return jaar + '-' + maandTekst + '-' + dagTekst;
	}

	// Controleert of de tweede datum niet eerder is dan de eerste.
	// Zo wel, dan wordt de tweede datum gelijk gezet aan de eerste.
	// Datums in het formaat jaar-maand-dag kun je als tekst vergelijken.
	function controleerPeriode() {
		if (van === '') {
			return;
		}

		if (tot === '') {
			return;
		}

		if (tot < van) {
			tot = van;
		}
	}

	// Wordt aangeroepen als de eerste datum verandert via het veld
	function vanIsVeranderd(event) {
		var nieuweWaarde = event.target.value;
		van = nieuweWaarde;
		controleerPeriode();
	}

	// Wordt aangeroepen als de tweede datum verandert via het veld
	function totIsVeranderd(event) {
		var nieuweWaarde = event.target.value;
		tot = nieuweWaarde;
		controleerPeriode();
	}

	function vanEenDagTerug() {
		van = verschuifDatum(van, -1);
		controleerPeriode();
	}

	function vanEenDagVooruit() {
		van = verschuifDatum(van, 1);
		controleerPeriode();
	}

	function totEenDagTerug() {
		tot = verschuifDatum(tot, -1);
		controleerPeriode();
	}

	function totEenDagVooruit() {
		tot = verschuifDatum(tot, 1);
		controleerPeriode();
	}

	function resetDatums() {
		van = standaardVan;
		tot = standaardTot;
	}
</script>

<article>
	<section>
		<div class="dag">
			<button class="left" type="button" onclick={vanEenDagTerug}>‹</button>
			<input type="date" value={van} oninput={vanIsVeranderd} />
			<button class="right" type="button" onclick={vanEenDagVooruit}>›</button>
		</div>

		<span>to</span>

		<div class="dag">
			<button class="left" type="button" onclick={totEenDagTerug}>‹</button>
			<input type="date" value={tot} min={van} oninput={totIsVeranderd} />
			<button class="right" type="button" onclick={totEenDagVooruit}>›</button>
		</div>

		<button class="reset" type="button" onclick={resetDatums}
			>Reset<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="size-6"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
				/>
			</svg>
		</button>
	</section>
</article>

<style>
	:root {
		--height-1: 25px;
		--height-2: 50px;
	}

	section {
		display: flex;
		gap: 1em;
	}

	div.dag {
		display: flex;
		width: max-content;
		justify-content: center;
	}

	button {
		height: var(--height-1);
		width: var(--height-1);
		background: var(--background-button);
		color: var(--text-color);
		border-style: none;
		outline: 1px solid var(--component-outline);
		align-self: center;

		&:hover {
			background: var(--hover-color);
		}
	}

	input {
		display: flex;
		height: var(--height-1);
		border-radius: 0;
		border-style: none;
		border-bottom: 1px solid var(--component-outline);
		border-top: 1px solid var(--component-outline);
		background: var(--background-button);
		color: var(--text-color);
		text-align: center;
		align-self: center;
	}

	span {
		align-self: center;
	}

	input[type='date']::-webkit-calendar-picker-indicator {
		filter: invert(1);
	}

	.left {
		border-radius: 1em 0 0 1em;
	}

	.right {
		border-radius: 0 1em 1em 0;
	}

	.reset {
		display: flex;
		height: var(--height-width);
		font-size: var(--text-size-s);
		outline: none;
		width: fit-content;
		gap: 0.5em;
		padding: 0.5em;
		justify-content: center;
		align-self: center;
		border-radius: 10px;

		svg {
			align-self: center;
			width: 20px;
			height: 20px;
		}
	}
</style>
