// Post-build fix: Astro's i18n redirect page (dist/index.html) hardcodes
// <meta name="robots" content="noindex">. Flip it to "index" so the root
// homepage redirect isn't marked as noindex.
import { readFile, writeFile } from 'node:fs/promises';

const path = 'dist/index.html';

(async () => {
	try {
		let html = await readFile(path, 'utf8');
		const before = html;
		html = html.replace(/content="noindex"/g, 'content="index"');
		if (html !== before) {
			await writeFile(path, html, 'utf8');
			console.log('[fix-root-robots] Updated robots meta to index in dist/index.html');
		} else {
			console.log('[fix-root-robots] No changes needed in dist/index.html');
		}
	} catch (err) {
		console.error('[fix-root-robots] Failed:', err.message);
		process.exit(1);
	}
})();
