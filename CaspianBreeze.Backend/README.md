# Caspian Breeze Resort — ASP.NET Core MVC (Web API) Server Qurulum Təlimatı

Bu qovluq daxilində **Caspian Breeze Resort & Spa** veb-saytının bütün **MVC (Model-View-Controller)** arxitekturası üzrə qurulmuş ayrıca backend sistemi yerləşir. Bu sistem:
- **İstifadəçi Qeydiyyatı və Giriş (Authentication - JWT, Login/Register)**
- **Otaqların (Rooms) idarə olunması üzrə CRUD əməliyyatları**
- **Rezervasiya (Bookings) yaradılması və idarə olunması üzrə CRUD təhlilləri** (gecələrin sayını və ümumi qiyməti avtomatik hesablayır)
- **Müştəri Rəyləri (Testimonials) və Əlaqə Müraciətlərinin (Contact Inquiries) CRUD emalı**

Layihənin relyasiyalı verilənlər bazası olaraq **PostgreSQL** ilə inteqrasiyası nəzərdə tutulub. Aşağıda layihəni **JetBrains Rider** platformasında açaraq işlətmək və **DBeaver** verilənlər bazası idarəetmə alətinə bağlamaq üçün addım-addım tam təlimat göstərilmişdir.

---

## 🏗️ 1. JetBrains Rider-də Layihənin Açılması

1. **Rider IDE**-ni işə salın.
2. Əsas ekranda **"Open"** (Aç) düyməsinə klikləyin.
3. Bu backend qovluğunu (`CaspianBreeze.Backend`) seçərək açın.
4. Rider layihə asılılıqlarını yükləmək üçün avtomatik olaraq `dotnet restore` əmrini işlədəcək.

---

## 🗄️ 2. PostgreSQL Qurulması və Verilənlər Bazası Tənzimləməsi

Layihəni işə salmazdan əvvəl lokal olaraq PostgreSQL bazasının aktiv olduğunu dəqiqləşdirilməliyik:

*Əgər sizdə hələ PostgreSQL qurulmayıbsa, Docker vasitəsilə 1 saniyədə işə sala bilərsiniz:*
```bash
docker run --name caspian_postgres -e POSTGRES_PASSWORD=your_secure_password -p 5432:5432 -d postgres
```

### `appsettings.json` Faylında Baza Bağlantısının Qurulması:
`appsettings.json` faylını açın və `ConnectionStrings` bölməsini öz PostgreSQL məlumatlarınıza uyğun tənzimləyin:
```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=caspian_breeze_db;Username=postgres;Password=your_secure_password"
}
```

---

## 🐬 3. DBeaver ilə Verilənlər Bazasına Qoşulmaq

Rider-də yaradılan dataları vizual şəkildə izləmək və cədvəlləri idarə etmək üçün **DBeaver** proqramından istifadə edəcəyik:

1. **DBeaver** proqramını açın.
2. Sol yuxarı küncdəki **"New Database Connection"** (Yeni Baza Əlaqəsi) düyməsinə klikləyin (və ya `Plug` ikonuna).
3. Siyahıdan **PostgreSQL**-i seçin və asılılıq sürücülərini (drivers) yüklənməsinə icazə verin (`Download`).
4. **Connection Settings** pəncərəsində aşağıdakı sahələri doldurun:
   - **Host:** `localhost`
   - **Port:** `5432`
   - **Database:** `caspian_breeze_db` (bunu əvvəlcədən yaratmasanız belə, miqrasiya zamanı avtomatik yaradılacaq)
   - **Username:** `postgres`
   - **Password:** `your_secure_password` (baza şifrəniz)
5. Aşağıdakı **"Test Connection"** düyməsinə basıb əlaqənin uğurlu (`Success`) olduğunu yoxlayın.
6. **"Finish"** düyməsini klikləyin.

---

## ⚙️ 4. Entity Framework Core (EF Core) Migrasiyalarının Edilməsi

Bazanın cədvəllərini avtomatik formalaşdırmaq və otaq məlumatlarını bazaya yükləmək (Seed Data) üçün miqrasiyalar tətbiq etməliyik:

### A. Terminal Veb Konsolu ilə (Rider Terminalında):
Rider-in daxili Terminalını açın və aşağıdakı əmrləri daxil edin:

1. **EF Core alətinin qlobal quruluşu (əgər yoxdursa):**
   ```bash
   dotnet tool install --global dotnet-ef
   ```
2. **İlk miqrasiyanın (cədvəl şablonlarının) yaradılması:**
   ```bash
   dotnet ef migrations add InitialCreate
   ```
3. **Miqrasiyaların verilənlər bazasına köçürülməsi (Cədvəllər yaradılır):**
   ```bash
   dotnet ef database update
   ```

*Bu əmrdən dərhal sonra **DBeaver**-ə daxil olub `Schemes` -> `public` -> `Tables` bölməsini yeniləsəniz (F5), bura `Users`, `Rooms`, `Bookings`, `Testimonials` və `ContactInquiries` cədvəllərinin artıq tam şəkildə yaradıldığını və lüks otaqların avtomatik olaraq daxil edildiyini (Rooms cədvəlində data olaraq) görəcəksiniz!*

---

## 🚀 5. Layihənin Rider IDE-də İşə Salınması

1. Rider-in yuxarı sağ küncündə **Run Configuration** bölməsində layihə proyektinizin seçildiyini yoxlayın.
2. Yaşıl **Run (Play)** düyməsinə və ya klaviaturadan `Shift + F10` (macOS-da `Control + R`) düymələrini basaraq sistemi işə salın.
3. Brauzerdə avtomatik olaraq Swagger sənədləşmə portalı açılacaq: **`http://localhost:5xxx/swagger`**
4. Burada siz visual olaraq API-ları test edə bilərsiniz:
   - `/api/Auth/register` üzərindən yeni istifadəçi qeydiyyatı edin.
   - `/api/Auth/login` üzərindən giriş edərək **JWT Token** əldə edin.
   - Əldə etdiyiniz token-i yuxarıdakı **"Authorize"** düyməsinə klikləyərək `Bearer ssenariniz_token` formatında yazaraq səlahiyyət tələb edən digər CRUD əməliyyatlarını da test edə bilərsiniz.

---

## 🛠️ MVC Arxitektura Fayllarının Qısa İcmalı

- 📂 **Models/**: Bazadakı cədvəllərin və data strukturunun tərifi.
- 📂 **Controllers/**: CRUD əməliyyatlarını idarə edən və sorğuları cavablandıran əsas loqika qatı.
- 📂 **Data/**: EF Database Context bağlantısı və başlanğıc otaq yüklənmələri (database seeder).
- ⚙️ **Program.cs**: Bütün sistemin (JWT, CORS, Swagger, Database) tənzimləmə və işəsalma mərkəzi.
- ⚙️ **appsettings.json**: Kimlik məlumatları, gizli açarlar və bazanın qoşulma xətti.
