// Themakleuren voor Chart.js.
// Chart.js tekent op een <canvas> en kan dus geen CSS-variabelen gebruiken: hij heeft echte kleuren nodig.
// Dit bestand leest die kleuren uit de stylesheet en laat de grafieken meewisselen met het thema.

import { createSubscriber } from 'svelte/reactivity';

const PALETTE = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];

// Geeft de echte kleur van een CSS-variabele terug, bijvoorbeeld "rgb(28, 24, 48)".
// getPropertyValue() zou letterlijk "light-dark(...)" teruggeven. Daarom zetten we de variabele
// als kleur op een tijdelijk element: de browser rekent dan de kleur uit voor het huidige thema.
function readColor(name) {
	const probe = document.createElement('span');
	probe.style.color = `var(${name})`;
	document.body.append(probe);
	const color = getComputedStyle(probe).color;
	probe.remove();
	return color;
}

// Reactieve themakleuren.
// Een $effect die themeColors.current leest, draait vanzelf opnieuw zodra het thema wisselt.
class ThemeColors {
	// createSubscriber luistert alleen zolang er een $effect is die de kleuren gebruikt,
	// en ruimt de listeners daarna zelf op.
	#subscribe = createSubscriber((update) => {
		// De light-dark-switch verandert data-theme op <html>
		const observer = new MutationObserver(update);
		observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });

		// Zonder data-theme volgt de pagina het besturingssysteem
		const controller = new AbortController();
		matchMedia('(prefers-color-scheme: dark)').addEventListener('change', update, {
			signal: controller.signal
		});

		return () => {
			observer.disconnect();
			controller.abort();
		};
	});

	get current() {
		this.#subscribe();
		return {
			text: readColor('--text-color'),
			grid: readColor('--component-outline'),
			background: readColor('--component-background'),
			palette: PALETTE.map(readColor)
		};
	}
}

export const themeColors = new ThemeColors();

// Zet tekst- en gridkleuren op een bestaande grafiek en tekent hem opnieuw.
// De grafiek blijft staan: opnieuw aanmaken liet hem verspringen van grootte.
export function applyThemeColors(chart, { text, grid }) {
	const { options } = chart;

	for (const scale of Object.values(options.scales)) {
		scale.ticks.color = text;
		scale.grid.color = grid;
		scale.border.color = grid;
	}
	options.plugins.legend.labels.color = text;

	chart.update();
}
