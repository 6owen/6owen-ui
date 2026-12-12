self.revision="8775c16c8c43";self.files=["/","/assets/ContactDialog-Dh6qiaLC.js","/assets/DiscShelf-B5-_l3Jm.js","/assets/alac.worker-DwB9GLRk.js","/assets/announce-DnIOo4t7.js","/assets/index-9ASE4ylj.js","/assets/index-Cp19RGpE.css","/assets/projection-EOx-7UlN.js","/assets/rolldown-runtime-BLXQ4ufn.js","/assets/sheet-presentation-kAOBDvmy.js","/favicon.ico?v=7754eb7e8c19","/icons/apple-touch-icon.png?v=e6f4825b17ab","/icons/blade-192.png?v=930abe06b8e7","/icons/blade-512.png?v=18068e9bfdd3","/icons/blade-maskable.png?v=4465d4df3062","/icons/favicon.svg?v=a72313838f3e","/icons/monochrome.svg?v=ccb9e6b066e1","/manifest.webmanifest?v=77c9638e6375","/media/catalog.json?v=d22b95035b2d","/media/covers/cd01.webp?v=6b7f7bcbe067","/media/covers/cd02.webp?v=3df4809eed9f","/media/covers/cd03.webp?v=7daf13085921","/media/covers/cd04.webp?v=b5209e85fd12","/media/covers/cd05.webp?v=276729cf4d89","/media/covers/cd06.webp?v=e5305d91437d","/media/covers/cd07.webp?v=90ee9cd30f9c","/media/covers/cd08.webp?v=48f40af29fd9","/media/covers/cd09.webp?v=ee6d652758f8","/media/covers/cd10.webp?v=18dcee975d0c","/media/covers/cd11.webp?v=0e723593ed11","/media/covers/cd12.webp?v=aa2e35bfba47","/media/covers/cd13.webp?v=eb3d2410afee","/media/covers/cd14.webp?v=e7675eb24a93","/media/covers/cd15.webp?v=151543c8973d","/media/covers/cd16.webp?v=b080ffee015a","/media/covers/cd17.webp?v=8f49669f2b3b","/media/covers/cd18.webp?v=c3d2d9892e7c","/media/covers/cd19.webp?v=aa4e8d6b10c1","/media/covers/cd20.webp?v=299a121aae8f","/media/covers/cd21.webp?v=6482174a2aae","/media/effects/close.wav?v=f6c6a6a3823c","/media/effects/coin.wav?v=ff1ea438b828","/media/effects/key.wav?v=7ad9f3e58e27","/media/effects/mount.wav?v=c44993160fc2","/media/effects/open.wav?v=fa325e47c83d","/media/effects/slide.wav?v=26606ef30bee","/media/effects/step.wav?v=bf95cfc82926","/media/textures/desk.webp?v=c3d8421d79a1","/media/textures/walnut.webp?v=1893e822a883","/media/wechat-1701.svg?v=f20decb18c9c"];
/// <reference lib="webworker" />
const worker = globalThis;
const prefix = "bb-1701-";
const cacheName = prefix + "assets";
// 新旧页面可同时读取各自版本的文件。只有首页没有内容哈希，跟随本次构建。
const files = new Map(worker.files.map((file) => {
	const url = new URL(file, worker.location.origin);
	if (url.pathname === "/") url.searchParams.set("v", worker.revision);
	return [url.pathname, url.href];
}));
async function install() {
	const cache = await caches.open(cacheName);
	if (worker.registration.active) {
		const stored = new Set((await cache.keys()).map((key) => key.url));
		const missing = Array.from(files.values()).filter((key) => !stored.has(key));
		// 整批写入，下载失败时旧版仍然可用。
		return cache.addAll(missing.map((key) => new Request(key, { priority: "low" })));
	}
	// 首次安装用原路径复用页面刚下载的文件，存储时统一按内容版本区分。
	await Promise.all(Array.from(files, async ([path, key]) => {
		const response = await fetch(path, { priority: "low" });
		if (!response.ok) throw new Error("离线资源加载失败 " + path);
		await cache.put(key, response);
	}));
}
worker.addEventListener("install", (event) => event.waitUntil(install()));
async function activate() {
	const cache = await caches.open(cacheName);
	const current = new Set(files.values());
	for (const key of await cache.keys()) {
		if (!current.has(key.url)) await cache.delete(key);
	}
	for (const name of await caches.keys()) {
		if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
	}
	await worker.clients.claim();
}
worker.addEventListener("activate", (event) => event.waitUntil(activate()));
worker.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET") return;
	const url = new URL(request.url);
	const key = files.get(url.pathname);
	if (!key || url.origin !== worker.location.origin) return;
	event.respondWith(caches.match(key, { cacheName }).then((hit) => hit ?? fetch(request)));
});
