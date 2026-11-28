# MI Theme

Memleket İsterim için geliştirilen WordPress teması.

## Statik önizleme

[Temayı tarayıcıda aç](https://duayenalper.github.io/mi-news-wordpress-theme/)

Önizleme, temanın `style.css` dosyasını ve `inc/demo-import.php` içindeki örnek içerikleri kullanır. Başyazı, açıklama, yazı listesi, yazı ayrıntıları ve iletişim bölümlerini WordPress kurulumu olmadan açabilirsiniz. Kategori filtresi tarayıcıda çalışır. İletişim bağlantısı e-posta uygulamanızı açar.

Yerel önizlemeyi oluşturmak için Node.js ile depo kökünden şu komutu çalıştırın.

```sh
node preview/build.mjs
```

Oluşan `dist/index.html` dosyası tek başına tarayıcıda açılır. GitHub Pages iş akışı aynı komutla üretilen dosyayı yayınlar.

WordPress'e tema olarak kurulum için [kurulum kılavuzuna](INSTALLATION.md) bakın.
