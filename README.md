# TaskFlow
React ve yapay zekâ desteğiyle geliştirilen modern görev yönetim uygulaması.
# 🚀 TaskFlow

### Vibe Coding ile Yapay Zekâ Destekli Web Geliştirme

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel)
![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)

## 📌 Proje Hakkında

TaskFlow, Web Programlama dersi final projesi kapsamında
geliştirilen modern bir görev yönetim uygulamasıdır.

Projenin temel amacı, Vibe Coding yaklaşımıyla yapay zekâ
destekli web geliştirme sürecini uygulamalı olarak incelemektir.

Uygulama React ve Vite teknolojileri kullanılarak geliştirilmiş,
GitHub üzerinden paylaşılmış ve Vercel ile yayınlanmıştır.

## 🌐 Canlı Uygulama

🔗 https://taskflow-osm-fad2.vercel.app

## ✨ Uygulama Özellikleri

- Yeni görev oluşturma
- Görev silme
- Görevleri tamamlandı olarak işaretleme
- Düşük, orta ve yüksek öncelik belirleme
- Görev arama
- Görev filtreleme
- Dinamik istatistik paneli
- Tamamlanma oranı hesaplama
- LocalStorage ile kalıcı veri saklama
- Modern koyu tema
- Mobil uyumlu arayüz

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| React | Kullanıcı arayüzü geliştirme |
| Vite | Geliştirme ve derleme |
| JavaScript | Uygulama mantığı |
| CSS | Görsel tasarım |
| Node.js | Geliştirme ortamı |
| LocalStorage | Tarayıcıda veri saklama |
| ChatGPT | Kod üretimi ve hata çözümü |
| Grok Build | Kod geliştirme ortamı |
| GitHub | Kaynak kodlarının paylaşılması |
| Vercel | Uygulamanın yayınlanması |

## 🤖 Yapay Zekâ Destekli Geliştirme

Proje geliştirilirken doğal dil komutlarıyla yapay zekâdan
destek alınmıştır.

Yapay zekâ aşağıdaki aşamalarda kullanılmıştır:

- Proje yapısının oluşturulması
- React bileşenlerinin geliştirilmesi
- Yeni özelliklerin eklenmesi
- Kullanıcı arayüzünün tasarlanması
- Hataların analiz edilmesi
- Çözüm önerilerinin oluşturulması
- Test senaryolarının hazırlanması
- Dağıtım sorunlarının çözülmesi

Üretilen kodlar geliştirici tarafından uygulanmış,
kontrol edilmiş ve manuel olarak test edilmiştir.

## 📂 Proje Dosya Yapısı

```text
TaskFlow/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   └── TaskStats.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Kurulum ve Çalıştırma

Bilgisayarınızda Node.js ve Git kurulu olmalıdır.

### 1. Projeyi indirin

```bash
git clone https://github.com/Osmanozturk7/TaskFlow.git
```

### 2. Proje klasörüne girin

```bash
cd TaskFlow
```

### 3. Bağımlılıkları yükleyin

```bash
npm install
```

### 4. Uygulamayı çalıştırın

```bash
npm run dev
```

### 5. Tarayıcıda açın

http://localhost:5173

### Üretim sürümünü oluşturma

```bash
npm run build
```

## 🧪 Test Sonuçları

| Test Senaryosu | Sonuç |
|---|---|
| Görev ekleme | ✅ Başarılı |
| Görev silme | ✅ Başarılı |
| Görev tamamlama | ✅ Başarılı |
| Öncelik belirleme | ✅ Başarılı |
| Görev filtreleme | ✅ Başarılı |
| Görev arama | ✅ Başarılı |
| İstatistik hesaplama | ✅ Başarılı |
| Veri kalıcılığı | ✅ Başarılı |
| Canlı uygulama erişimi | ✅ Başarılı |

Yayın sonrasında gerçekleştirilen 6 manuel kontrolün
tamamı başarılı olmuştur.

## 🐞 Karşılaşılan Hatalar ve Çözümleri

| Problem | Çözüm |
|---|---|
| Node.js kurulum problemi | Portable Node.js kullanıldı |
| npm komutunun tanınmaması | PATH değişkeni düzenlendi |
| Görev önceliği problemi | Bileşenler kontrol edildi ve sayfa yenilendi |
| package.json bulunamaması | Eksik kaynak dosyaları GitHub'a yüklendi |
| Vercel çıktı dizini hatası | Output Directory ayarı düzeltildi |

## 📊 Projenin Sınırlılıkları

- Uygulama istemci tarafında çalışmaktadır.
- Harici bir veritabanı bulunmamaktadır.
- Kullanıcı giriş sistemi bulunmamaktadır.
- Veriler ilgili tarayıcıda saklanmaktadır.
- Cihazlar arasında veri senkronizasyonu yapılmamaktadır.
- Kapsamlı otomatik test ve güvenlik testi yapılmamıştır.

## 🔮 Gelecekte Eklenebilecek Özellikler

- [ ] Kullanıcı giriş sistemi
- [ ] Veritabanı entegrasyonu
- [ ] Görev düzenleme
- [ ] Son teslim tarihi
- [ ] Hatırlatıcı bildirimler
- [ ] Cihazlar arası senkronizasyon
- [ ] Otomatik testler

## 👥 Proje Ekibi

| Grup Üyesi | Görev |
|---|---|
| Osman Öztürk | Vibe Coding ve yapay zekâ araçları |
| Mutahhar Can Savaşan | TaskFlow ve teknik geliştirme |
| Emir İlyas Kayar | Hata analizi, testler ve değerlendirme |

## 📚 Kaynaklar

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Node.js](https://nodejs.org/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Documentation](https://docs.github.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [ChatGPT](https://chatgpt.com/)

## 🎓 Akademik Bilgiler

- Ders: Web Programlama
- Proje: Final Projesi
- Konu: Vibe Coding ile Yapay Zekâ Destekli Web Geliştirme
- Uygulama: TaskFlow
- Yıl: 2026

## 📝 Sonuç

Bu proje kapsamında yapay zekâ destekli web geliştirme
süreci fikir aşamasından canlı uygulamaya kadar
uygulamalı olarak gerçekleştirilmiştir.

Yapay zekânın kod geliştirme ve hata çözme süreçlerine
katkısı incelenmiş, insan denetiminin ve test süreçlerinin
önemi gözlemlenmiştir.

---

**TaskFlow — Fikirden çalışan web uygulamasına.**
