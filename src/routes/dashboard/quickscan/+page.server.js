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

// Haalt de quickscan-data als JSON op uit de Google Spreadsheet (gviz-endpoint)
// en zet die om naar objecten, zodat de pagina er grafieken van kan maken.
export async function load({ fetch }) {
	const res = await fetch(
		'https://docs.google.com/spreadsheets/d/1vEsKb2zxGMj8OP45Csb_kChSGUk_uDHClx9Ht0UwPTk/gviz/tq?tqx=out:json'
	);

	if (!res.ok) {
		error(500, 'Er ging iets mis bij het ophalen van de data');
	}

	// Google stuurt geen pure JSON terug maar JavaScript:
	// google.visualization.Query.setResponse({...});
	// Daarom eerst als tekst ophalen en alleen het stuk tussen de eerste { en laatste } parsen.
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
		Object.fromEntries(columns.map((column, index) => [column, cellValue(row.c[index])]))
	);

	const vehicleCounts = countColumn(rows, 'Voertuigtype');
	const transportCounts = countColumn(rows, 'Transporttype');
	const activityCounts = countColumn(rows, 'Activiteit');
	const activityLocationCounts = countColumn(rows, 'Plek activiteit');
	const hinderCounts = countColumn(rows, 'Hinder');
	const statusCounts = countColumn(rows, 'Status plek');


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
