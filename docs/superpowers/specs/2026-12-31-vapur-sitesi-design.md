# Vapurlu portfolyo: tasarım

Durum: onay bekliyor. Kod yazılmadı.

## Amaç

Ziyaretçi önce Arda'yı tanısın, sonra projelerini vapurla gezerek keşfetsin. Site hem akılda kalsın hem de acelesi olan bir işe alımcıyı bekletmesin.

Beğenilen taslak `Desktop/portfolyo-taslak-vapur/index.html` görünüm ve davranış için ölçüdür. Taslağın kodu olduğu gibi taşınmaz; okunabilir parçalar hâlinde yeniden yazılır.

## Ziyaretçi ne görür?

| Adres | İçerik |
|---|---|
| `/` | Hakkımda: tanıtım, GitHub, e-posta, LinkedIn. Yanında yüzen vapur. |
| `/projects` | Oyun: 11 proje adası ve iletişim feneri. |
| `/projects#budget-tracker` | Oyun açılır, vapur doğrudan o adaya gider. Tek bir projeyi paylaşmak için. |
| `/notes` ve yazılar | Yazılar kalır, görünümleri yeni siteye uydurulur. |
| `/about`, `/contact` | `/` adresine yönlenir; içerikleri artık orada. |

- **Projelerim**'e basınca sayfa yeniden yüklenmez: kâğıt çekilir, kamera uzaklaşır. Geri tuşu Hakkımda'ya döndürür.
- **Liste olarak gör:** Oyunun menüsünden bütün projeler düz yazı olarak açılır. 3B açılmayan cihazda doğrudan bu liste gelir. Arama motorları da bu metni okur.
- **Türkçe ve İngilizce:** Bütün yazılar iki dilde olur; İngilizce adresler `/en` ile başlar.
- **Gündüz ve akşam:** Şimdiki açık/koyu tema düğmesinin yerini alır.

## Kapsam dışı

- Yeni görevler ve yeni adalar. Bunlar site yayına girdikten sonra eklenebilir.
- Sunucu, veritabanı ve ziyaretçi hesabı. Gezilen iskeleler yalnızca ziyaretçinin tarayıcısında tutulur.

## Düşünülen yollar

1. **Mevcut Next.js projesinde, sade Three.js ile (önerilen).** Diller, notlar, adresler ve Vercel ayarı korunur. Taslaktaki 3B kod en az değişiklikle taşınır.
2. **React Three Fiber ile.** 3B sahne React bileşenleriyle yazılır. Kod React'e daha çok benzer, ama çalışan sahnenin baştan kurulması ve bir kütüphane daha eklenmesi gerekir.
3. **Taslağı tek dosya olarak siteye koymak.** En hızlısı, ama İngilizce, notlar ve arama motoru desteği eksik kalır; tek dosyayı geliştirmek de zorlaşır.

## Yapı

- `/` ve `/projects` ortak bir sayfa düzenini paylaşır. 3B sahne bu düzende durur, böylece iki adres arasında geçerken kapanmaz.
- Sahne ayrı dosyalara bölünür: deniz, adalar, vapur, martılar, rota, kamera, ses, gündüz/akşam. Her dosya tek bir iş yapar.
- Proje metinleri yalnızca `lib/projects.ts` içinde durur. Adanın yeri ve modeli ayrı bir dosyada, projenin `id` değeriyle eşleşir. Yeni proje eklemek için ikisine birer kayıt yazmak yeter; adası olmayan proje listede yine görünür.
- Three.js, yazı ekrana geldikten sonra yüklenir. Sayfa sahneyi beklemeden okunur ve tıklanır.
- Artık kullanılmayan eski görünüm bileşenleri ve `framer-motion` ile `next-themes` kaldırılır.

## Hata durumları

- 3B açılmazsa Hakkımda aynen çalışır, Projelerim proje listesini açar.
- Hareketi azaltmayı seçmiş ziyaretçide kamera geçişi, dalga ve duman durur.
- E-posta kopyalanamazsa adres yine seçilebilir ve tıklanabilir.
- Yavaş cihazda gölge ve çözünürlük düşürülür.

## Bitti sayılması için

- Bütün projelere vapurla, menüden ve listeden ulaşılıyor; her iki dilde.
- Rota bulucu ile proje-ada eşleşmesi için otomatik test var.
- Tip denetimi, lint ve derleme temiz; konsolda hata yok.
- Klavyeyle kullanılabiliyor; telefon boyutunda taşma yok.
- Arda siteyi kendi telefonunda denedi ve akıcı buldu.

## Çalışma düzeni

1. Bekleyen düzeltmeler `fix/hydration-ve-iletisim` dalına commit edilir.
2. Yeni site bu daldan açılan `vapur-sitesi` dalında yapılır.
3. `main` ve canlı site değişmez. GitHub'a gönderme ve yayına alma için ayrıca onay alınır.

## Arda'dan gelecek bilgi

- Üçüncü sınıf mı, 2022 girişli mi? Mevcut sitede başlangıç 2022 yazıyor. Yanıt gelene kadar "üçüncü sınıf" kullanılır, yıl yazılmaz.
