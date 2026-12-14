# TASKFLOW - Gorev ve Proje Yonetim Sistemi API

Node.js + Express ile gelistirilmis, REST API mantiginda calisan gorev yonetimi bitirme projesidir. Yüklenen TASKFLOW yonergesinin **zorunlu dort asamasini** kapsar: analiz/tasarim, backend altyapisi, CRUD + logger, Postman testleri.

## Gereksinimler
- Node.js 18 veya uzeri
- npm (Node.js ile birlikte gelir)
- Postman (manuel API testleri icin)

## Kurulum

```bash
git clone https://github.com/KULLANICI_ADI/taskflow-backend-api.git
cd taskflow-backend-api
npm install
npm start
```

> `KULLANICI_ADI` ifadesini kendi GitHub kullanici adinizla degistirin. Proje zip olarak indirildiyse `git clone` yerine klasoru acip terminalde `npm install` ve `npm start` komutlarini calistirin.

Gelisitirme modunda calistirmak icin: `npm run dev`.
Varsayilan adres: `http://localhost:3000`.
Port degistirmek icin: `PORT=4000 npm start` (Windows PowerShell: `$env:PORT=4000; npm start`).

## Endpoint'ler

| Metot | Endpoint | Islev | Basari kodu |
|---|---|---|---|
| POST | `/api/tasks` | Gorev olustur | 201 |
| GET | `/api/tasks` | Tum gorevleri listele | 200 |
| GET | `/api/tasks/:id` | Gorev detayi | 200 |
| PUT | `/api/tasks/:id` | Gorev alanlarini guncelle | 200 |
| DELETE | `/api/tasks/:id` | Gorev sil | 204 |

Karsilama endpoint'i: `GET /`.

### Gorev olusturma ornegi

```http
POST http://localhost:3000/api/tasks
Content-Type: application/json
```

```json
{
  "title": "Kullanici kayit API'sini gelistir",
  "description": "Kayit endpoint'ini tamamla",
  "assignee": "Ece",
  "project": "Musteri Portali",
  "priority": "high",
  "status": "pending"
}
```

`id`, `createdAt` ve `updatedAt` sunucuda otomatik olusturulur. Varsayilan `priority: medium`, `status: pending` degerleridir. Durum secenekleri: `pending`, `in-progress`, `completed`; oncelik secenekleri: `low`, `medium`, `high`.

**PUT ornegi:** `PUT /api/tasks/<id>` + `{"status":"completed"}`. Bu projede PUT, belirtilen alanlari degistirir; diger alanlar korunur. Bilinmeyen veya hatali alanlar 400, bulunmayan gorevler 404 cevabi alir.

## Veri saklama

Gorevler `data/tasks.json` dosyasinda JSON dizisi olarak saklanir. Dosya ilk kurulumda `[]` ile gelir. API ile eklenen veriler dosyaya kaydedilir ve yeniden baslatildiginda korunur. Bu, egitimin zorunlu kapsami icin secilen basit bir yontemdir; ayri SQL/veritabani servisi gerekmez. Gelistirme surecinde veriyi sifirlamak icin sunucu kapaliyken `data/tasks.json` dosyasini `[]` olarak duzenleyin.

## Logger

`src/middleware/logger.js` tum isteklere tarih-saat, HTTP metodu ve URL bilgisini konsola yazar. Ornek: `[2026-11-21T12:00:00.000Z] GET /api/tasks`.

## Test

Otomatik testler: `npm test` (Node.js 18+ ve `npm install` sonrasinda).

**Postman ile zorunlu teslim kaniti:**
1. `postman/Taskflow_CRUD.postman_collection.json` dosyasini Postman > Import ile acin.
2. Koleksiyonu verilen sirayla calistirin: POST, GET liste, GET detay, PUT, DELETE; son istekte silme sonrasi 404 kontrolu yapilir.
3. `{{baseUrl}}` degiskeni `http://localhost:3000` olmalidir. POST istegi olusturdugu ID'yi otomatik olarak `{{taskId}}` degiskenine yazar.
4. Her bir zorunlu CRUD isteginin Postman'da **basarili gercek yanitini** (request, status, response, test sonucu gorunur) ayri ekran goruntusu olarak kaydedin. `docs/Postman_Ekran_Goruntuleri/` klasorune ekleyin. Ornek adlar: `01_post_201.png`, `02_get_list_200.png`, `03_get_detail_200.png`, `04_put_200.png`, `05_delete_204.png`.
5. `204 No Content` isteginde yanit govdesinin bos olmasi normaldir.

## Proje yapisi

```text
src/
  app.js                  Express uygulamasi
  server.js               Sunucu baslatma
  routes/taskRoutes.js    CRUD routing
  controllers/            HTTP istek/yanitlari
  repositories/           JSON veri islemleri
  middleware/logger.js    Zorunlu logger
  utils/taskFields.js     Gorev alanlari ve temel kontroller
data/tasks.json           Baslangic veri dosyasi
tests/                    Birim ve entegrasyon testleri
postman/                  Postman koleksiyonu
docs/                     Proje tasarimi, kurulum notu, gercek test fotograflari
```

## Teslim

GitHub reposunu `public` yapin ve kaynak kodunu (`package.json` dahil), `README.md` dosyasini, proje tanitim PDF'ini ve gercek Postman ekran goruntulerini commit edin. Formdaki ayri alanlara proje tasarim PDF, kurulum notu DOCX, en fazla 10 test PNG/JPG ve public GitHub repo baglantisini girin. Formun diger uc proje alani da ayri zorunluluktur; bu repo yalnizca Backend Gelistirme teslimine yoneliktir.
