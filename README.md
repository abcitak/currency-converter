# Döviz Çevirici (Currency Converter)

Bootstrap 5 ve JavaScript kullanılarak geliştirilmiş, gerçek zamanlı döviz kuru verileriyle çalışan bir döviz çevirici uygulamasıdır.

Uygulama, FreeCurrencyAPI üzerinden güncel döviz kurlarını çekerek kullanıcıların farklı para birimleri arasında hızlı ve kolay dönüşüm yapmasını sağlar.

## Özellikler

* Güncel döviz kurları ile dönüşüm
* Dinamik para birimi listesi
* Bootstrap 5 ile responsive tasarım
* Anlık hesaplama
* Sayı formatlama desteği
* Hata yönetimi
* API entegrasyonu

## Kullanılan Teknolojiler

* HTML5
* CSS3
* Bootstrap 5
* JavaScript (ES6+)
* Fetch API
* Async / Await
* FreeCurrencyAPI

## Kurulum

### 1. Projeyi klonlayın

```bash
git clone https://github.com/kullaniciadi/currency-convert.git
```

### 2. Proje klasörüne girin

```bash
cd currency-convert
```

### 3. FreeCurrencyAPI anahtarınızı ekleyin

app.js dosyasında bulunan aşağıdaki alanı düzenleyin:

```javascript
const API_KEY = "YOUR_API_KEY";
```

### 4. Projeyi çalıştırın

index.html dosyasını tarayıcıda açmanız yeterlidir.

## Bu Projede Neler Kullanıldı?

* JavaScript Async / Await kullanımı
* Fetch API ile veri çekme
* REST API entegrasyonu
* DOM Manipülasyonu
* Event Listener kullanımı
* Sayı formatlama işlemleri
* Bootstrap ile responsive tasarım geliştirme
* Hata yakalama ve yönetimi

## Gelecekte Eklenebilecek Özellikler

* Karanlık tema desteği
* Geçmiş kur bilgileri
* Grafik desteği
* Favori para birimleri
* Kur değişim yüzdesi gösterimi
* PWA desteği
