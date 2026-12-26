// Service worker of the public page: the whole game is kept, so that it also starts without internet.
// VERSION and FILES are filled in by the build, see vite.config.ts.
const VERSION = 'dcb55fdaf475';
const FILES = ["assets/app.webmanifest","assets/bell-BAYhb_S1.mp3","assets/birds-BIA1w4-y.mp3","assets/cannon-DKq8E_iu.mp3","assets/chop-1-B0dugBFy.mp3","assets/collapse-DGhCFLP9.mp3","assets/crickets-DWoxYzxl.mp3","assets/dog-md8_8eTV.mp3","assets/done-C4UJ16pw.mp3","assets/elephant-CPBI8hIN.mp3","assets/emscripten-module-uFzwHH0Y.wasm","assets/emscripten-module.browser-CxtofgZE.js","assets/ffi-4V2b7xu3.js","assets/fire-B644H0Ff.mp3","assets/gull-1-CMY9Ff_g.mp3","assets/gull-2-BZQkWCEQ.mp3","assets/hammer-1-BeNR-fUR.mp3","assets/howl-BTfId6es.mp3","assets/icon-180.png","assets/icon-192.png","assets/icon-512.png","assets/icon-5QXGYEcY.svg","assets/impact-CghowcrA.mp3","assets/index-BJW9uOJy.js","assets/module-ES6BEMUI-1pDpJVLn.js","assets/music-aufbau-BVt3ilVx.mp3","assets/music-schlacht-oUmcjEZB.mp3","assets/music-titel-CgicvBbn.mp3","assets/order-CdTyyeGh.mp3","assets/pick-1-13Gb9W_J.mp3","assets/pick-2-Dl9CVmeL.mp3","assets/place-CvOD7sGN.mp3","assets/sheep-wTqrsqnu.mp3","assets/shot-1-C8XSzH0j.mp3","assets/shot-2-IBiMIb3P.mp3","assets/shot-3-yQbQBmgB.mp3","assets/sword-1-DZfXdjdX.mp3","assets/sword-2-B5SYcT9C.mp3","assets/sword-3-DPexYCrS.mp3","assets/thunder-D4L_D36X.mp3","assets/tree-Dq7XACEg.mp3","assets/voice-england-CXN48GXf.mp3","assets/voice-france-BInND5t0.mp3","assets/voice-habsburg-m4GdPqO-.mp3","assets/voice-hussites-ditXx7jH.mp3","assets/voice-irish-DfG16ahK.mp3","assets/voice-ottomans-PBYjR8ZW.mp3","assets/voice-picts-BfFtxkkN.mp3","assets/voice-poland-DvmDiWmT.mp3","assets/voice-saxons-CVAlbhLQ.mp3","assets/voice-scots-DtKgnNq3.mp3","assets/voice-sweden-B5VN3Lyh.mp3","assets/voice-swiss-u3dVRFWL.mp3","assets/voice-vikings-Db0gaK3v.mp3","own/ashlar.jpg","own/bark.jpg","own/brick.jpg","own/dirt.jpg","own/figure.png","own/grass.jpg","own/leaves.png","own/manifest.json","own/planks.jpg","own/plaster.jpg","own/shingle.jpg","own/slate.jpg","own/stone.jpg","own/thatch.jpg","own/tile.jpg","own/timber.jpg"];
const CACHE = `rts-${VERSION}`;
/** Files that keep their name when they change, and the second look, which is only kept once somebody has used it. */
const EXTRA = 'rts-extra';

/** All files of one build together, or none: page and code have to match. */
async function keep() {
  const cache = await caches.open(CACHE);
  const page = await fetch('./', { cache: 'reload' });
  const text = await page.clone().text();
  const code = FILES.find((file) => /index-.*\.js$/.test(file));
  if (!page.ok || !text.includes(code)) throw new Error('This page belongs to another build.');
  for (const file of FILES) {
    // the names of these change with their content, so that an old copy is still good
    const known = /-[\w-]{8}\.\w+$/.test(file) ? await caches.match(file) : undefined;
    const response = known ?? (await fetch(file, { cache: 'no-cache' }));
    if (!response.ok) throw new Error(`${file}: ${response.status}`);
    await cache.put(file, response);
  }
  await cache.put('./', page);
}

/** Music asks for pieces of a file, and some browsers insist on getting only these. */
async function piece(request, response) {
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '');
  if (!range || response.status !== 200) return response;
  const whole = await response.arrayBuffer();
  const from = Number(range[1]);
  const to = range[2] ? Math.min(Number(range[2]), whole.byteLength - 1) : whole.byteLength - 1;
  if (from > to) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${whole.byteLength}` } });
  const headers = new Headers(response.headers);
  headers.set('content-range', `bytes ${from}-${to}/${whole.byteLength}`);
  headers.set('content-length', String(to - from + 1));
  return new Response(whole.slice(from, to + 1), { status: 206, headers });
}

async function answer(request) {
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    // the newest version if there is internet
    try {
      return await fetch(request.url, { cache: 'no-cache' });
    } catch (error) {
      const page = await (await caches.open(CACHE)).match('./');
      if (page) return page;
      throw error;
    }
  }
  const cache = await caches.open(CACHE);
  const kept = await cache.match(request, { ignoreSearch: true });
  if (kept && url.pathname.includes('/assets/')) return piece(request, kept);
  try {
    const response = await fetch(request);
    if (response.status === 200 && !kept && !url.pathname.includes('/assets/')) await (await caches.open(EXTRA)).put(request, response.clone());
    return response;
  } catch (error) {
    const old = kept ?? (await (await caches.open(EXTRA)).match(request));
    if (old) return piece(request, old);
    throw error;
  }
}

self.addEventListener('install', (event) => event.waitUntil(keep().catch(async (error) => {
  await caches.delete(CACHE);
  throw error;
})));
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('rts-') && name !== CACHE && name !== EXTRA) await caches.delete(name);
})()));
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && new URL(request.url).origin === location.origin) event.respondWith(answer(request));
});
