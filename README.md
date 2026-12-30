# Yasir Arda Ayvacıoğlu: kişisel site

Türkçe ve İngilizce portfolyo sitesi. Ana sayfa beni anlatır; "Projelerim" düğmesi, projelerin birer ada olduğu ve vapurla gezilen 3B haritayı açar.

Yayında: https://ardayvcglcom.vercel.app

Next.js 14, TypeScript, Three.js, next-intl ve Vitest ile yazıldı. Tailwind yalnızca yazılarda kullanılır.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # rota, tuş, kayıt, çeviri ve arayüz kuralları
npm run lint
npm run build
```

## Sayfalar

| Adres | İçerik |
|---|---|
| `/`, `/en` | Hakkımda |
| `/projects`, `/en/projects` | Vapurlu harita; `#allgaming` gibi bir ek doğrudan o adaya götürür |
| `/notes`, `/en/notes` | Yazılar |

Tarayıcı 3B sahneyi açamazsa aynı projeler düz liste olarak görünür.

## Klasörler

- `app/[locale]/(dunya)`: Hakkımda ve harita. İkisi ortak düzeni paylaşır, bu yüzden sahne sayfa geçişinde kapanmaz.
- `app/[locale]/(site)`: yazılar.
- `components/world`: React arayüzü (düğmeler, kart, liste).
- `lib/world`: harita, rota ve oyun kuralları. Sahnenin kendisi `scene/` altındadır, React bilmez.
- `messages`: iki dildeki arayüz metinleri.

## Yeni proje ekleme

1. `lib/projects.ts` içine projeyi iki dilde ekle.
2. `lib/world/places.ts` içine aynı `id` ile adanın yerini ve modelini ekle.
3. Yeni bir model gerekiyorsa `lib/world/scene/island-models.ts` içine yaz.
4. `npm test` çalıştır: adaların çakışmadığını ve her iskeleye rota bulunduğunu denetler.
