import { redirect } from '@sveltejs/kit';

// Er is geen homepagina op /, dus stuur bezoekers meteen door naar het dashboard.
export function load() {
	redirect(307, '/dashboard');
}
