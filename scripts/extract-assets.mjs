import { mkdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_ROOT = join(__dirname, '..', 'public', 'images');
const CDN_BASE = 'https://framerusercontent.com/images/';

/**
 * Exact 1:1 photography manifest audited from https://scissor.framer.website
 * across all 12 sitemap pages.
 */
const ASSETS = [
  // Hero slideshow & featured glass card
  ['hero/slide-1.webp', '6qFMrA7vReWmLSggr88d46kY9U.webp'],
  ['hero/slide-2.webp', 'V58R2MYJtWfle5p2mrObdbNRXw.webp'],
  ['hero/slide-3.webp', '0Ypf4KGT6ycdUchfswgnjrOsPo.webp'],
  ['hero/featured.webp', 'wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp'],

  // Expanding specialty panels (5)
  ['panels/skin-fade.webp', 'Xyk1fvbk0SGM0pIRxA5shCNaEEE.webp'],
  ['panels/curls.webp', 'UGnEaJFDrCNOnovrBQPNskuXZBA.webp'],
  ['panels/balayage.webp', 'bKYU8vb4On2bE0nYEW8bVK3O0.webp'],
  ['panels/beard.webp', 'SRIsJWzzakIwUj5mOcwkP11RffI.webp'],
  ['panels/long-layers.webp', 'AeEFEDJCGboGbOqtm0GfjK9k0.webp'],

  // Service category thumbnails (4)
  ['services/cuts.webp', 'TEftg5TOIaCQUq5AKNrwxyHfpO0.webp'],
  ['services/colour.webp', '1inQQomU11PucTno16DDSVZfifA.webp'],
  ['services/grooming.webp', '5HWm5BwUc211lW4Yneu9LldYSNg.webp'],
  ['services/care.webp', '85MLEfM8g7C836osRShgeztJ5eM.webp'],

  // Why HAIRSense cards (4)
  ['reasons/consultation.webp', '33WoD3f26gBX3vN4OCYmTjNY1zI.webp'],
  ['reasons/every-hair.webp', '7Rylf5NFgpPsrOiesP0TGSVbpuc.webp'],
  ['reasons/products.webp', 'L0dUyqQpHcw26sfX1GBq0wNUU0.webp'],
  ['reasons/open-studio.webp', '3C1obMWMtQuuSTCtxoU9XzZUWA.webp'],

  // Before / After Transformations (3 pairs)
  ['transformations/case-1-before.webp', 'LhnggSRDmXwuz9wL09487hJgU.webp'],
  ['transformations/case-1-after.webp', 'wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp'],
  ['transformations/case-2-before.webp', 'noAH72TLMucVuPfYRqahLNrMY.webp'],
  ['transformations/case-2-after.webp', 'aCDuKb1cw2hLdVD3FC7wr2WdPMc.webp'],
  ['transformations/case-3-before.webp', 'fMTiJi2sJdzEkS6zGnH3yLGLg.webp'],
  ['transformations/case-3-after.webp', 'aai83K5Hhb8s4barfyOwtk9TL6w.webp'],

  // Stylist portraits (4)
  ['stylists/priya-shah.webp', 'J1a65UDVyNd0DcDwCEKcNA3Bw8Y.webp'],
  ['stylists/jonah-kim.webp', '0jTlQ3cZIyrt7N8Jj8cofJUU.webp'],
  ['stylists/ava-laurent.webp', 'D1z1kmNYONWPNcDZHXMsEkSwerw.webp'],
  ['stylists/marcus-reid.webp', 'nFNWLkWHydVICXsPR31XAtfaRDc.webp'],

  // Stylist recent work galleries (12)
  ['work/priya-1.webp', 'EqhzDF2itOkKbv4PrvqlVBB7Hac.webp'],
  ['work/priya-2.webp', 'b0jyxOYkOD74tDaFPQIevXgCSpA.webp'],
  ['work/priya-3.webp', 'oIzHo5BmFrAbmtOE6jlakudaJo.webp'],
  ['work/jonah-1.webp', 'EMDX5dS9dLSH3VV88F8xlErehkg.webp'],
  ['work/jonah-2.webp', 'iZkPSSWDU3ABZiWnRAagmeXhwsE.webp'],
  ['work/jonah-3.webp', 'p92oLmkb0IpGTZfNwy1vpkDyYow.webp'],
  ['work/ava-1.webp', 'ucRbnSR5XsC9pVQch7v686eTwHo.webp'],
  ['work/ava-2.webp', 'Ku1RwwLnDo8TdXhA04QlKgGk.webp'],
  ['work/ava-3.webp', 'ne9iZXPUDrzNzSgbeCRg01J70.webp'],
  ['work/marcus-1.webp', 'URVVzOKNH3YkDD0DLshOwQ32k.webp'],
  ['work/marcus-2.webp', 'KFLG7adWV2yD8y6urzKgZY0ncGI.webp'],
  ['work/marcus-3.webp', 'UcDyc6WbBuRYq5drSBjq6ZKsnYk.webp'],

  // Your Visit pinned 4 steps
  ['visit/step-1-book.webp', 'zXU8nAQirlk3q7XPBgdd7HIYk.webp'],
  ['visit/step-2-consult.webp', 'RKbg1G5SCRaQH8YmD1E3OuXA14.webp'],
  ['visit/step-3-create.webp', 'ErkWKyy3dKwgeev8cISrk70LLU8.webp'],
  ['visit/step-4-care.webp', 'zPY6MwXuorDAlj5r4KwFPfix3ms.webp'],

  // Client reviews (4)
  ['reviews/daniel-okafor.webp', 'eQgf4JXyZh8qSDioleZGbKBawTU.webp'],
  ['reviews/sofia-russo.webp', '9fkUKrBJl6ab3H08ntGRcldEuc.webp'],
  ['reviews/kwame-asante.webp', 'Awwd5BcHJHBFAHiMZXwixJXXA.webp'],
  ['reviews/leah-martin.webp', '68glrMu5SF8KivitALGY0RDnQ.webp'],

  // Curved Archive Lookbook (14)
  ['lookbook/look-01.webp', 'mqShyftM6wUuiO8Gypwv6LSnNqk.webp'],
  ['lookbook/look-02.webp', 'NxYFT5mKijNxvlbhIu7hRI1fY.webp'],
  ['lookbook/look-03.webp', 'Wv8iQ4mnyySrEPDkrFP0EjKI.webp'],
  ['lookbook/look-04.webp', 'UIXoK8Qi058hAtIAP0klJTiwnA4.webp'],
  ['lookbook/look-05.webp', 'vehNgM6P2jpVeHe3DzmwFRdvDgE.webp'],
  ['lookbook/look-06.webp', 'dEU3e4R8qF31WvvhuQMBr0oiDOU.webp'],
  ['lookbook/look-07.webp', 'e8GASNB2z4X9zAEqZY1ByusOc8.webp'],
  ['lookbook/look-08.webp', 'x4tIpmSDKOVfKmqfRzTYv8nA.webp'],
  ['lookbook/look-09.webp', 'cZu5yvX5rnt22eFUoYnFb8qyc.webp'],
  ['lookbook/look-10.webp', '7xsaYC3BCeOF2IEgkhR3CRyFkg.webp'],
  ['lookbook/look-11.webp', 'JMg9rwgRlQ6lRRqhlLNNGjEfA7Y.webp'],
  ['lookbook/look-12.webp', 'kZ7a98RSt3b9MyYFhjTZZSBI8.webp'],
  ['lookbook/look-13.webp', 'WCszI9R16V2oj27Wi2oiOtpleI.webp'],
  ['lookbook/look-14.webp', 'RpxcpO33XfquiJGrn6ShFmfkR8.webp'],

  // Secondary page heroes & About studio gallery
  ['pages/about-hero.webp', '7l4VARrSeo2GvadbJrYJEaZpwI.webp'],
  ['pages/about-founder.webp', '0nAz6vDYi06OOte34a4To6HjeGM.webp'],
  ['pages/about-studio-1.webp', 'OAKnaCUpPQEN1CiBIgrJB0YLTeg.webp'],
  ['pages/about-studio-2.webp', 'cW79BDa4qsSNk8g3loH9zJOjsKY.webp'],
  ['pages/about-studio-3.webp', 'cUZEVlDkpMBRI9WgB1sAarP1gyk.webp'],
  ['pages/about-studio-4.webp', 'aN8A7Z6dV7f4KlQGoIZOMLUHg.webp'],
  ['pages/about-studio-5.webp', 'd5wwyuEfCBDSYF22yj81MN79qsc.webp'],
  ['pages/services-hero.webp', 'gxo3K7j0zroNKWnfR7xDEcM.webp'],
  ['pages/stylists-hero.webp', 'CWF4CqZIeUKg0HoRgIpr3LrQ4gE.webp'],
  ['pages/contact-hero.webp', 'azOkrWuibKB7DiRkNnCqPvpYvc.webp'],
  ['pages/not-found-hero.webp', 'NqUWToyHts0BsHYNGUhlR6aEYZ4.webp'],
];

async function downloadOne(relPath, remoteFile) {
  const dest = join(OUT_ROOT, relPath);
  await mkdir(dirname(dest), { recursive: true });

  // Skip if already downloaded & non-empty
  try {
    const info = await stat(dest);
    if (info.size > 1000) return { relPath, bytes: info.size, skipped: true };
  } catch {
    // proceed to download
  }

  const url = `${CDN_BASE}${remoteFile}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 500) throw new Error(`Unexpected small payload (${buf.length} bytes)`);
    await writeFile(dest, buf);
    return { relPath, bytes: buf.length, skipped: false };
  } catch {
    // Fallback to curl (uses macOS system cert store)
    await execFileAsync('curl', ['-fsSL', url, '-o', dest]);
    const info = await stat(dest);
    if (info.size < 500) throw new Error(`Failed curl download for ${relPath}`);
    return { relPath, bytes: info.size, skipped: false };
  }
}

async function main() {
  const concurrency = 8;
  let idx = 0;
  let downloaded = 0;
  let skipped = 0;
  let totalBytes = 0;
  const failures = [];

  async function worker() {
    while (idx < ASSETS.length) {
      const current = idx++;
      const [relPath, remoteFile] = ASSETS[current];
      try {
        const result = await downloadOne(relPath, remoteFile);
        totalBytes += result.bytes;
        if (result.skipped) skipped++;
        else downloaded++;
      } catch (err) {
        failures.push({ relPath, remoteFile, error: String(err) });
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));

  console.log(
    `Asset extraction complete: ${downloaded} downloaded, ${skipped} cached, ${failures.length} failed (${(totalBytes / 1024 / 1024).toFixed(2)} MB total across ${ASSETS.length} assets).`
  );
  if (failures.length > 0) {
    console.error('Failed assets:', failures);
    process.exit(1);
  }
}

main();
