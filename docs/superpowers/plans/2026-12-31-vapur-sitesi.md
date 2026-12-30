# Vapurlu Portfolyo Yapım Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Onaylanan vapur taslağını, iki dilli ve arama motorlarının okuyabildiği gerçek siteye çevirmek.

**Architecture:** `/` ve `/projects`, `(dunya)` rota grubunun ortak düzenini paylaşır; 3B sahne bu düzende yaşadığı için sayfa geçişinde kapanmaz. Sahne React'ten bağımsız, sade Three.js modülleridir; React yalnızca arayüzü çizer ve `WorldHandle` üzerinden konuşur. Rota, tuş, adres, kayıt ve kalite kuralları saf fonksiyonlardır ve test edilir.

**Tech Stack:** Next.js 14, TypeScript, next-intl 3, Tailwind (yalnızca notlar), CSS Modules (dünya), `three@0.160.1`, `@types/three@0.160.0`, `vitest@^3`.

**Spec:** `docs/superpowers/specs/2026-12-31-vapur-sitesi-design.md`

**Taslak (görünüm ve davranış ölçüsü):** `C:/Users/Yasir Arda/Desktop/portfolyo-taslak-vapur/index.html`. Aşağıda "taslak: X" denince bu dosyadaki X bölümü ya da fonksiyonu kastedilir. Renk, ölçü, hız ve süre değerleri oradan aynen alınır; kod okunabilir adlarla yeniden yazılır.

## Global Constraints

- Çalışma dalı `vapur-sitesi`; `fix/hydration-ve-iletisim` dalından açılır. `main` değişmez. Push ve yayın yapılmaz.
- Diller `tr` (öneksiz) ve `en` (`/en`). Ekrandaki her yazı `messages/tr.json` ve `messages/en.json` içinden ya da `lib/projects.ts`'ten gelir.
- Proje metinleri yalnızca `lib/projects.ts` içinde durur.
- Yazı 3B sahneyi beklemez: `three` yalnızca dinamik `import()` ile yüklenir.
- `prefers-reduced-motion` açıkken kamera geçişi, dalga ve duman durur.
- Sınıf bilgisi "üçüncü sınıf"; üniversiteye başlama yılı hiçbir yerde yazmaz.
- Yeni görev, yeni ada, sunucu ya da veritabanı eklenmez.
- Her görevin sonunda `npx tsc --noEmit`, `npm run lint` ve `npm test` temizdir.

## Review Focus

1. Adreste olmayan ada (`/projects#yanlis`): oyun normal açılır, hata çıkmaz. → Görev 3
2. Tarayıcı kaydı kapalı ya da bozuk: gezilenler boş başlar, oyun çalışır. → Görev 3
3. Sahne yüklenirken Projelerim'e basmak ya da geri dönmek: sahne gelince son istenen durum uygulanır. → Görev 3
4. Hakkımda, liste ya da bir düğme kullanılırken ok, boşluk ve Ctrl tuşları: vapur değil, sayfa tepki verir. → Görev 3
5. Telefonda 3B bağlamının oyun sırasında kapanması: donuk ekran yerine proje listesi açılır. → Görev 6

## Dosyalar

| Dosya | Sorumluluk |
|---|---|
| `lib/projects.ts` | `Project` tipi ve proje metinleri |
| `lib/world/places.ts` | Adaların yeri, boyu, model adı |
| `lib/world/route.ts` | Rota bulucu (A*) |
| `lib/world/rules.ts` | Tuş, adres, gezilenler, kalite kuralları |
| `lib/world/handle.ts` | Sahne yüklenmeden verilen komutları tutan aracı |
| `lib/world/scene/kit.ts` | Ortak malzeme ve şekil yardımcıları |
| `lib/world/scene/sea.ts` | Deniz |
| `lib/world/scene/island-models.ts` | 12 ada modeli |
| `lib/world/scene/islands.ts` | Zemin, ağaç, iskele, lamba, bayrak |
| `lib/world/scene/ferry.ts` | Vapur modeli, sürüş, köpük, duman |
| `lib/world/scene/gulls.ts` | Martılar ve simit |
| `lib/world/scene/daylight.ts` | Gündüz ve akşam |
| `lib/world/scene/camera.ts` | Kamera ve etiket konumları |
| `lib/world/sound.ts` | Deniz, düdük ve martı sesi |
| `lib/world/create-world.ts` | Parçaları birleştirir, döngüyü çalıştırır |
| `components/world/world-shell.tsx` | Tarayıcı bileşeni: sahne, kip, liste |
| `components/world/game-ui.tsx` | Menü, düğmeler, mini harita, sayaç |
| `components/world/place-card.tsx` | Yanaşınca açılan kart |
| `components/world/about-sheet.tsx` | Hakkımda (sunucu bileşeni) |
| `components/world/project-list.tsx` | Düz proje listesi (sunucu bileşeni) |
| `components/world/world.module.css` | Taslağın stili |
| `app/[locale]/(dunya)/` | `layout.tsx`, `page.tsx`, `projects/page.tsx` |
| `app/[locale]/(site)/` | Notlar ve düz sayfa düzeni |

---

### Task 1: Proje verisi, adalar ve test altyapısı

**Files:** Create `vitest.config.ts` (`@` → depo kökü), `lib/world/places.ts`, `tests/places.test.ts`, `tests/messages.test.ts`. Modify `package.json` (`"test": "vitest run"`), `lib/projects.ts`, `components/project-card.tsx` (tipi `lib/projects.ts`'ten alır).

**Interfaces — Produces:**
```ts
// lib/projects.ts
export type Text = { tr: string; en: string };
export interface Project { /* bugünkü alanlar */ shortName: Text }
// lib/world/places.ts
export type ModelName = 'bank'|'carPark'|'tower'|'arcade'|'phoneBox'|'laptop'|'camera'|'objectFrame'|'masts'|'shield'|'signpost'|'lighthouse';
export interface Place { id: string; x: number; z: number; r: number; labelHeight: number; model: ModelName }
export const CONTACT_ID = 'contact';
export const PLACES: Place[];              // 12 kayıt
export type Circle = { x: number; z: number; r: number };
export function pierDirection(p: Place): { x: number; z: number };  // birim vektör; taslak: p.dx, p.dz
export function dockOf(p: Place): { x: number; z: number };         // taslak: p.dock
export function solidsOf(places: Place[]): Circle[];                // ada (r + 1.6) ve iskele daireleri; taslak: solids
```

Konum, yarıçap ve etiket yüksekliği taslaktaki `PLACES`'ten gelir. Eşleşme:

| Taslak | Proje `id` | `shortName` tr / en | model |
|---|---|---|---|
| budget | budget-tracker | BudgetTracker | bank |
| parking | smart-parking-ml | Smart Parking | carPark |
| ita | istanbul-transportation-assistant | İstanbul Ulaşım Asistanı / Istanbul Transit Assistant | tower |
| gaming | allgaming | AllGaming | arcade |
| chat | llm-chatbot | LLM Chatbot | phoneBox |
| site | ardaywcgl-com | Kişisel site / Personal site | laptop |
| face | opencv-face-recognition | FaceVision | camera |
| nesne | ml-math-image-process | Nesne Tanıma / Object Recognition | objectFrame |
| socket | chatbot-supported-socket | Soket Sohbeti / Socket Chat | masts |
| virus | virus-antivirus | Virüs Simülasyonu / Virus Simulation | shield |
| ceviri | multiple-translate | Çoklu Dil Çeviri / Multi-language Translator | signpost |
| contact | contact | (mesajlardan) İletişim Feneri / Contact Lighthouse | lighthouse |

- [ ] `vapur-sitesi` dalını aç; `three`, `@types/three`, `vitest` kur.
- [ ] Testleri yaz:
```ts
test('her projenin bir adası var', () =>
  expect(PLACES.map(p => p.id).sort()).toEqual([...projects.map(p => p.id), CONTACT_ID].sort()));
test('adalar çakışmıyor', () => { for (const a of PLACES) for (const b of PLACES)
  if (a !== b) expect(Math.hypot(a.x-b.x, a.z-b.z)).toBeGreaterThan(a.r + b.r + 6); });
test('iki dilde aynı anahtarlar var', () => expect(keysOf(tr)).toEqual(keysOf(en)));  // iç içe anahtarlar "a.b.c", sıralı
```
- [ ] `npm test` → FAIL (modül yok).
- [ ] Veriyi yaz; `npm test` → PASS.
- [ ] Commit: `Projeleri adalarla eşleştir, test altyapısını kur`

### Task 2: Rota bulucu

**Files:** Create `lib/world/route.ts`, `tests/route.test.ts`.

**Interfaces — Consumes:** `PLACES`, `Circle`, `dockOf`, `solidsOf`. **Produces:**
```ts
export type Point = { x: number; z: number };
export const WORLD_LIMIT = 96;
export function createNavigator(solids: Circle[]): {
  isFree(x: number, z: number): boolean;
  route(from: Point, to: Point): Point[];   // başlangıç hariç, hedef dahil
};
```
Algoritma taslaktaki gibi: 102×102 ızgara, 2 birim hücre, A*, sonra görüş hattı olan köşeleri atma.

- [ ] Testleri yaz:
```ts
test('her iskeleden her iskeleye adalara çarpmadan gidilir', …);
  // her çift: route(a,b).at(-1) dockOf(b)'ye 0.01'den yakın; yol 0.5 birimde bir örneklenir, her nokta her adadan r + 1.6'dan uzak
test('karaya tıklanınca en yakın suya gider', …);   // hedef = ada merkezi → isFree(son nokta) true
test('dünyanın dışına çıkmaz', …);                  // hedef (500,500) → hypot(son nokta) < WORLD_LIMIT
```
- [ ] `npm test` → FAIL; uygula; → PASS.
- [ ] Commit: `Vapur için rota bulucuyu ekle`

### Task 3: Oyun kuralları

**Files:** Create `lib/world/rules.ts`, `lib/world/handle.ts`, `tests/rules.test.ts`, `tests/handle.test.ts`.

**Interfaces — Produces:**
```ts
// rules.ts
export type Mode = 'about' | 'game';
export type GameKey = 'up'|'down'|'left'|'right'|'simit'|'horn'|'close';
export function gameKey(e: { code: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean; onControl: boolean },
  state: { mode: Mode; listOpen: boolean }): GameKey | null;
export function placeFromHash(hash: string): string | null;
export function loadSeen(storage: Storage | null): Set<string>;       // anahtar: 'vapur-gezilen'
export function saveSeen(storage: Storage | null, seen: Set<string>): void;
export type Quality = { pixelRatio: number; shadows: boolean };
export function createQualityMeter(): { add(frameMs: number): Quality | null };  // düşürme gerekince yeni kalite
// handle.ts
export interface World {
  setMode(mode: Mode): void; goTo(id: string): void; leaveCard(): void;
  setDusk(on: boolean): void; setSound(on: boolean): void;
  throwSimit(): void; horn(): void; dispose(): void;
}
export function createHandle(): World & { attach(world: World): void };
```
Kurallar: ok tuşları ve WASD yön, boşluk simit, H düdük, Esc kapat. Boşluk, odak bir düğme ya da bağlantıdayken oyuna gitmez. Kalite 60 karelik ortalama 24 ms'yi geçince sırayla `{1.25, gölgeli}` ve `{1, gölgesiz}` olur; 250 ms'den uzun kareler (arka plan sekmesi) sayılmaz.

`createHandle`: sahne bağlanmadan önce son `setMode`, `setDusk`, `setSound` ve `goTo` değerini saklar, `attach` anında bu sırayla uygular. `setMode('about')` bekleyen `goTo`'yu siler. Bağlanmadan gelen simit ve düdük yok sayılır.

- [ ] Testleri yaz:
```ts
expect(gameKey({ ...key, code: 'ArrowUp' }, { mode: 'about', listOpen: false })).toBeNull();
expect(gameKey({ ...key, code: 'ArrowUp' }, { mode: 'game', listOpen: true })).toBeNull();
expect(gameKey({ ...key, code: 'KeyD', ctrlKey: true }, game)).toBeNull();
expect(gameKey({ ...key, code: 'Space', onControl: true }, game)).toBeNull();
expect(gameKey({ ...key, code: 'KeyW' }, game)).toBe('up');
expect(placeFromHash('#budget-tracker')).toBe('budget-tracker');
expect(placeFromHash('#yanlis')).toBeNull();  expect(placeFromHash('#%')).toBeNull();
expect(loadSeen(null).size).toBe(0);  expect(loadSeen(throwingStorage).size).toBe(0);
expect(loadSeen(storageWith('budget-tracker,yanlis'))).toEqual(new Set(['budget-tracker']));
expect(() => saveSeen(throwingStorage, new Set(['x']))).not.toThrow();
// kalite: 60×30ms → {1.25,true}; 60×30ms daha → {1,false}; sonra hep null; 60×16ms → null; 60×1000ms → null
// aracı: setMode('game'), goTo('allgaming'), attach → dünya bu iki çağrıyı bu sırayla alır
// aracı: setMode('game'), goTo('allgaming'), setMode('about'), attach → yalnızca setMode('about')
```
- [ ] `npm test` → FAIL; uygula; → PASS.
- [ ] Commit: `Tuş, adres, kayıt ve kalite kurallarını ekle`

### Task 4: Hakkımda, proje listesi ve sayfa kabuğu (3B'siz çalışan site)

**Files:** Create `components/world/{about-sheet,project-list,world-shell}.tsx`, `components/world/world.module.css`, `app/[locale]/(dunya)/{layout,page}.tsx`, `app/[locale]/(dunya)/projects/page.tsx`, `app/[locale]/(site)/layout.tsx`. Move `about`, `contact`, `notes` → `(site)/`. Modify `app/[locale]/layout.tsx` (Navbar ve Footer `(site)/layout.tsx`'e taşınır; yazı tipi `next/font` ile Overpass, `latin` + `latin-ext`), `messages/*.json`. Delete `app/[locale]/page.tsx`, `app/[locale]/projects/`, `app/[locale]/template.tsx`.

**Interfaces — Produces:**
```tsx
export function AboutSheet({ locale }: { locale: 'tr'|'en' }): JSX.Element
export function ProjectList({ locale }: { locale: 'tr'|'en' }): JSX.Element   // her proje <article id={`proje-${id}`}>
export function WorldShell({ locale, children }: { locale: 'tr'|'en'; children: ReactNode }): JSX.Element
```
`WorldShell` kipi adresten bulur (`usePathname()`, `@/lib/navigation`): `/` → `about`, `/projects` → `game`. Sayfa içeriği `children` olarak gelir: `/` kâğıdı, `/projects` listeyi verir. Bu görevde liste her zaman görünür; Görev 5'ten sonra yalnızca istenince ya da 3B yoksa görünür. `noscript` altında hep görünür.

Metinler `world` anahtarı altına eklenir. Türkçeler taslaktaki gibidir; İngilizceler:

| Anahtar | İngilizce |
|---|---|
| lead | I'm a third-year software engineering student at Fırat University. I love building websites, games and automations, and most of all the part behind them: the server and the database. |
| projects | My projects |
| projectsNote | I placed my 11 projects on a small map you explore by ferry. |
| startTitle | How did I start? |
| start1 | The first Python code I wrote in high school was simple, but seeing the computer do exactly what I asked fascinated me. Then I moved on to building interfaces with HTML, CSS and JavaScript. |
| start2 | When a project needed an API, I realised that was what really interested me. Server-side work, database design and how a system fits together appeal to me more. |
| workTitle | How do I work? |
| work | I learn by building. Before writing code I think about what I'm solving and for whom; then I make a small version, try it and go from there. Code is read more than it is written, so I take care to keep it readable. |
| toolsTitle | What do I use? |
| toolsDesktop / toolsWeb / toolsData / toolsAi | Desktop / Web / Database / AI |
| wantTitle | What do I want? |
| want | For my code to make someone's life a little easier. If you have an internship, a job or a project in mind, write to me. |
| email / copy / copied / copyFailed | Email / Copy / Copied / Failed |
| problem / solution / outcome | Problem / Solution / Outcome |
| openCode / openSite / noCode | Open the code on GitHub / Open the site / This project's code is not public. |
| notes | Notes (tr: Yazılar) |

`projectsNote` içindeki sayı `projects.length`'ten gelir. Kâğıdın üstünde sağda Yazılar ve dil bağlantısı durur. Ana sayfadaki `Person` JSON-LD korunur; `worksFor` alanı çıkarılır.

- [ ] Kabuğu, iki sayfayı ve metinleri yaz.
- [ ] `npm test` (dil anahtarları) → PASS; `npm run build` → hatasız.
- [ ] `npm start` ile denetle: `/`, `/en`, `/projects`, `/en/projects`, `/notes` 200 döner; `curl /projects` çıktısında 11 `proje-` kimliği vardır; konsolda hydration hatası yoktur.
- [ ] Commit: `Hakkımda bölümünü ve proje listesini yeni düzende kur`

### Task 5: 3B dünya ve Hakkımda'nın yanındaki vapur

**Files:** Create `lib/world/scene/{kit,sea,island-models,islands,ferry,camera}.ts`, `lib/world/create-world.ts`. Modify `components/world/world-shell.tsx`.

**Interfaces — Consumes:** `PLACES`, `solidsOf`, `pierDirection`, `createNavigator`, `createHandle`, `World`, `Mode`. **Produces:**
```ts
export interface WorldEvents { onDock(id: string | null): void; onGullCatch(total: number): void; onLost(): void }
export interface WorldElements { container: HTMLElement; labels: Map<string, HTMLElement>; ferryMarker: SVGElement | null }
export function createWorld(el: WorldElements, events: WorldEvents, opts: { calm: boolean; dusk: boolean; seen: Set<string> }): World; // 3B açılamazsa hata fırlatır
// scene parçalarının ortak biçimi
export interface Part { update(dt: number, time: number): void }
```
- Canvas'ı `createWorld` oluşturur ve kaba ekler; `dispose` döngüyü, dinleyicileri, geometrileri ve canvas'ı kaldırır. React Strict Mode'da iki kez kurulunca tek canvas kalır.
- `island-models.ts`: `export const models: Record<ModelName, (group: Group) => Part | void>`; taslak: `builders`.
- `about` kipinde vapur kendi turunu atar, kamera yakındır ve kâğıdın kapatmadığı alanı ortalar (taslak: `LOOP`, `NEAR`, `setViewOffset`).

- [ ] `create-world.ts` ve sahne parçalarını yaz; `WorldShell` bunları ilk boyamadan sonra dinamik `import()` ile yüklesin. Yükleme ya da kurulum hatasında liste görünür kalsın.
- [ ] Tarayıcıda taslakla yan yana karşılaştır: 1440×900 ve 375×812; 12 ada, vapur, köpük ve duman aynı.
- [ ] `/` ↔ `/projects` geçişinde canvas öğesinin aynı kaldığını doğrula (`document.querySelector('canvas')` referansı eşit).
- [ ] `npm run build` çıktısında `/` için ilk yüklenen JS'te `three` olmadığını doğrula.
- [ ] Commit: `Vapur dünyasını siteye taşı`

### Task 6: Oyun: sürüş, yanaşma, kart ve menü

**Files:** Create `components/world/{game-ui,place-card}.tsx`. Modify `lib/world/create-world.ts`, `lib/world/scene/{ferry,camera}.ts`, `components/world/{world-shell.tsx,world.module.css}`, `messages/*.json`.

**Interfaces — Consumes:** `gameKey`, `placeFromHash`, `World`, `WorldEvents`. **Produces:**
```tsx
export function PlaceCard({ id, locale, onClose }: { id: string; locale: 'tr'|'en'; onClose(): void }): JSX.Element
export function GameUi({ world, seen, message, onOpenList }: { world: World; seen: Set<string>; message: string; onOpenList(): void }): JSX.Element
```
- Klavye, suya tıklama, adaya tıklama, etiket, menü ve mini harita taslaktaki gibi çalışır.
- Yanaşınca adres `history.replaceState` ile `#<id>` olur; kart kapanınca ya da adadan ayrılınca silinir. `/projects#<id>` ile açılışta vapur o adaya gider.
- Menünün son satırı "Liste olarak gör" (View as list) listeyi açar; "Haritaya dön" (Back to the map) ve Esc kapatır. Kartın metni `projects.ts`'ten gelir; fener kartı e-posta, GitHub ve LinkedIn verir.
- `webglcontextlost` → `onLost` → liste açılır, üstünde "3B sahne kapandı. Projelerin tamamı burada." / "The 3D scene stopped. All projects are here." yazar.
- Kart açılınca odak kartın başlığına, kapanınca sahneye döner.

- [ ] Yaz; `npm test` → PASS.
- [ ] Tarayıcıda: 12 iskelenin her birine menüden git, kart açılıyor. `/projects#allgaming` ve `/projects#yanlis` dene.
- [ ] `WEBGL_lose_context` ile bağlamı düşür → liste açılıyor.
- [ ] Yalnızca klavyeyle Hakkımda → oyun → ada → kart → liste → geri turunu tamamla.
- [ ] Commit: `Sürüşü, proje kartlarını ve liste görünümünü ekle`

### Task 7: Akşam, ses, martılar, gezilenler ve kalite

**Files:** Create `lib/world/scene/{daylight,gulls}.ts`, `lib/world/sound.ts`. Modify `lib/world/create-world.ts`, `components/world/{game-ui,world-shell}.tsx`, `messages/*.json`.

**Interfaces — Consumes:** `loadSeen`, `saveSeen`, `createQualityMeter`. **Produces:** `createSound(): { setSea(on: boolean): void; horn(): void; chirp(): void; dispose(): void }` (AudioContext ilk kullanımda açılır).

- Ziyaretçinin saati 18.00–06.00 ise akşam başlar (taslak: `light`, `DAY`, `EVE`). Hakkımda'ya dönünce deniz sesi susar.
- Bayrak, sayaç, menüdeki "gezildi" işareti ve 12. iskeledeki kutlama taslaktaki gibi.
- Sayaç İngilizcesi: `{n} of {total} docks visited`; hepsi: `You visited every dock.`

- [ ] Yaz; `npm test` → PASS.
- [ ] Tarayıcıda: gündüz/akşam, simit, düdük, yenileyince gezilenlerin kalması, 12/12 kutlaması.
- [ ] Hareket azaltma açıkken kamera geçişi, dalga ve dumanın durduğunu doğrula.
- [ ] Commit: `Akşam vaktini, sesi ve iskele takibini ekle`

### Task 8: Notlar, yönlendirmeler ve temizlik

**Files:** Modify `(site)/layout.tsx`, `(site)/notes/page.tsx`, `(site)/notes/[slug]/page.tsx`, `app/not-found.tsx`, `app/sitemap.ts`, `app/globals.css`, `tailwind.config.ts`, `next.config.js`, `package.json`, `messages/*.json`. Delete `(site)/about`, `(site)/contact`, `components/{navbar,footer,project-card,developer-terminal,theme-provider}.tsx`, `components/ui/`, kullanılmıyorsa `lib/utils.ts`.

- Notlar taslağın kâğıt, mürekkep ve erguvan renklerini kullanır; tek sütun, en çok 70 karakter genişlik; üstte ad (→ `/`), Projelerim, dil bağlantısı. Koyu tema yoktur.
- `next.config.js` kalıcı yönlendirmeler: `/about`, `/contact`, `/tr/about`, `/tr/contact` → `/`; `/en/about`, `/en/contact` → `/en`.
- `sitemap.ts`: `''`, `/projects`, `/notes`, yazılar; iki dilde.
- 404 sayfası Türkçe ve İngilizce kısa metinle `/` bağlantısı verir.
- `framer-motion`, `next-themes`, `lucide-react`, `clsx`, `tailwind-merge` paketleri ve kullanılmayan mesaj anahtarları kaldırılır.

- [ ] Yaz; `npm run build` → hatasız; `rg "framer-motion|next-themes|lucide-react" app components lib` → boş.
- [ ] `npm start`: altı yönlendirme 308 döner, hedefleri doğru; `/sitemap.xml` içinde `about` ve `contact` yok.
- [ ] Commit: `Notları yeni görünüme uydur, eski sayfaları ve paketleri kaldır`

### Task 9: Son denetim

- [ ] `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` temiz.
- [ ] Üretim sunucusunda her adresi iki dilde 1440×900, 768×1024 ve 375×812 boyutunda aç: taşma ve konsol hatası yok.
- [ ] Hakkımda metni 3B yüklenmeden okunuyor (three isteğini engelleyerek dene); `/projects` bu durumda listeyi gösteriyor.
- [ ] README'yi yeni yapıya göre güncelle: çalıştırma, test, yeni proje ekleme (`lib/projects.ts` + `lib/world/places.ts`).
- [ ] Commit: `README'yi vapurlu siteye göre güncelle`
- [ ] Arda kendi telefonunda dener. Aynı ağdan açmak ya da önizleme yayını için önce ona sorulur.
