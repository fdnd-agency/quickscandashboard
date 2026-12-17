import { error } from '@sveltejs/kit';

// Tel hoe vaak elke waarde in een kolom voorkomt.
// ?? 0 betekent: heb je deze waarde nog niet gezien? begin dan bij 0
const countColumn = (rows, column) => {
	const counts = {};

	for (const row of rows) {
		const value = row[column];
		counts[value] = (counts[value] ?? 0) + 1;
	}

	return counts;
};

// Groepeer rijen op twee kolommen, voor een gestapelde grafiek (StackedChart).
// labels zijn plekken en worden balken
// stacks zijn statussen en worden kleuren van de balk
const groupRows = (rows, groupColumn, stackColumn) => {
	const labels = [...new Set(rows.map((row) => row[groupColumn]))];
	const stacks = [...new Set(rows.map((row) => row[stackColumn]))];

	const datasets = stacks.map((stack) => ({
		label: stack,
		// per balk: tel de rijen die bij deze balk én dit stuk horen
		data: labels.map(
			(label) =>
				rows.filter((row) => row[groupColumn] === label && row[stackColumn] === stack).length
		)
	}));

	return { labels, datasets };
};

// Haalt de quickscan-data als JSON op uit de Google Spreadsheet (gviz-endpoint)
// en zet die om naar objecten, zodat de pagina er grafieken van kan maken.
export async function load({ fetch, url }) {
	const res = await fetch(
		'https://docs.google.com/spreadsheets/d/1vEsKb2zxGMj8OP45Csb_kChSGUk_uDHClx9Ht0UwPTk/gviz/tq?tqx=out:json'
	);

	if (!res.ok) {
		error(500, 'Er ging iets mis bij het ophalen van de data');
	}

	// omdat google geen nette JSON terugstuurt moet je eerst parsen en dan wat er tussen {..} staat extracten om mee te kunnen werken
	const text = await res.text();
	const json = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));

	// cols bevat de kolomnamen (label), elke rij heeft een array c met cellen ({ v: waarde }).
	// Combineer die tot objecten, zodat je row.Voertuigtype kunt gebruiken i.p.v. rij.c[9].v
	// Lege cellen komen binnen als null of '' en worden 'Onbekend', zodat ze een label krijgen
	// in de grafieken. Geen || gebruiken: dan zou een echte 0 ook 'Onbekend' worden.
	const cellValue = (cell) => {
		const value = cell?.v;
		return value === null || value === undefined || value === '' ? 'Onbekend' : value;
	};

	const columns = json.table.cols.map((col) => col.label);
	const rows = json.table.rows.map((row) =>
		Object.fromEntries(columns.map((column, index) => [column, row.c[index]?.v ?? '']))
  );
 const range = url.searchParams.get('range') ?? '2d';
  const days = { '2d': 2, '7d': 7, '30d': 30, '90d': 90, '1y': 365 }[range] ?? 2;
  const from = new Date();
  from.setDate(from.getDate() - days);
	const filtered = rows.filter((row) => {
                  // Google geeft "Date(2026,8,15)", maand telt vanaf 0
                  if (!row.Datum) return false;
                  const [y, m, d] = row.Datum.match(/\d+/g).map(Number);
                  return new Date(y, m, d) >= from;


          });

	const vehicleCounts = countColumn(filtered, 'Voertuigtype');
	const transportCounts = countColumn(filtered, 'Transporttype');
	const activityCounts = countColumn(filtered, 'Activiteit');
	const activityLocationCounts = countColumn(filtered, 'Plek activiteit');
	const hinderCounts = countColumn(filtered, 'Hinder');
	const statusCounts = countColumn(filtered, 'Status plek');
	const stacked = groupRows(filtered, 'Plek activiteit', 'Status plek');


	// keys zijn de namen voor de labels, values de aantallen voor de staven/segmenten
	return {
		vehicleType: Object.keys(vehicleCounts),
		vehicleAmount: Object.values(vehicleCounts),

		transportType: Object.keys(transportCounts),
		transportAmount: Object.values(transportCounts),

		activityType: Object.keys(activityCounts),
		activityAmount: Object.values(activityCounts),

		activityLocationType: Object.keys(activityLocationCounts),
		activityLocationAmount: Object.values(activityLocationCounts),

		hinderType: Object.keys(hinderCounts),
		hinderAmount: Object.values(hinderCounts),

		statusType: Object.keys(statusCounts),
		statusAmount: Object.values(statusCounts),

		// { labels, datasets } voor StackedChart: status per plek activiteit
		stacked
	};
}

// Voorbeeld van wat countColumn berekent
// rij 1: Voertuigtype = 'Bestelbus'
// counts['Bestelbus'] = (counts['Bestelbus'] ?? 0) + 1;
// → { Bestelbus: 1 }

// rij 2: Voertuigtype = 'Bakwagen'
// → { Bestelbus: 1, Bakwagen: 1 }

// rij 3: Voertuigtype = 'Bestelbus'
// → { Bestelbus: 2, Bakwagen: 1 }