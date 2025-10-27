# ✅ MatteProfessor - Deployment Checklist

## 📋 Före Upload

### **Lokal förberedelse:**
- [ ] **Testa appen lokalt** - Fungerar på localhost:8001
- [ ] **API-anrop fungerar** - Ingen 500-fel
- [ ] **Rate limiting fungerar** - Testa med flera requests
- [ ] **Inga fel i webbläsarens konsol**
- [ ] **Alla filer redo** - HTML, CSS, JS, PHP, .htaccess

### **Säkerhetskontroll:**
- [ ] **config.php INTE i Git** - Verifiera .gitignore
- [ ] **API-nyckel säker** - Aldrig exponerad i frontend
- [ ] **.htaccess aktiverat** - Skyddar känsliga filer
- [ ] **CORS-inställningar** - Uppdaterade för one.com-domän

### **Förbered filer för upload:**
- [ ] **Skapa deployment-mapp** (utan config.php)
- [ ] **Kopiera alla filer** utom config.php
- [ ] **Verifiera filstruktur** - Alla nödvändiga filer finns

## 🚀 Under Upload

### **Stegvis deployment (VIKTIGT för one.com!):**

#### **Steg 1: Testa utan .htaccess**
- [ ] **Ladda upp index.html** (utan .htaccess)
- [ ] **Testa:** `https://din-domän.one.com/index.html`
- [ ] **Om 500-fel:** Kontakta one.com support
- [ ] **Om fungerar:** Fortsätt till steg 2

#### **Steg 2: Minimal .htaccess**
- [ ] **Ladda upp .htaccess.minimal** som `.htaccess`
- [ ] **Testa igen** - Ska fortfarande fungera
- [ ] **Om 500-fel:** Problem med filskydd-direktiv
- [ ] **Om fungerar:** Fortsätt till steg 3

#### **Steg 3: Full .htaccess**
- [ ] **Ladda upp .htaccess.onecom** som `.htaccess`
- [ ] **Testa igen** - Ska fungera med alla säkerhetsfunktioner
- [ ] **Om 500-fel:** Problem med headers/komprimering
- [ ] **Om fungerar:** Fortsätt till steg 4

#### **Steg 4: Resten av filerna**
- [ ] **Ladda upp script.js**
- [ ] **Ladda upp styles.css**
- [ ] **Ladda upp api.php**
- [ ] **Ladda upp deployment-test.html**
- [ ] **Ladda upp .gitignore**
- [ ] **Ladda upp README.md** (valfritt)

### **VIKTIGT - Ladda INTE upp:**
- [ ] **config.php** - Skapas på servern
- [ ] **api_logs.txt** - Skapas automatiskt
- [ ] **rate_limit.json** - Skapas automatiskt

## ⚙️ Konfiguration på Servern

### **Skapa config.php:**
- [ ] **Logga in på one.com** kontrollpanel
- [ ] **Öppna File Manager**
- [ ] **Skapa ny fil** config.php
- [ ] **Kopiera innehåll** från ONE_COM_DEPLOYMENT.md
- [ ] **Ersätt API-nyckel** med din riktiga nyckel
- [ ] **Uppdatera domän** i allowed_origins
- [ ] **Spara filen**

### **Verifiera filbehörigheter:**
- [ ] **config.php** - 644 (readable, not executable)
- [ ] **api.php** - 755 (executable)
- [ ] **.htaccess** - 644 (readable)
- [ ] **HTML/CSS/JS** - 644 (readable)

### **Stegvis testning:**
- [ ] **Testa deployment-test.html** först
- [ ] **Kör alla automatiska tester**
- [ ] **Kontrollera att alla tester passerar**
- [ ] **Om fel:** Följ felsökningsguiden

## 🔒 Säkerhetstester

### **Testa filskydd:**
- [ ] **config.php skyddad** - curl -I https://ditt-domän.com/config.php (403 Forbidden)
- [ ] **api_logs.txt skyddad** - curl -I https://ditt-domän.com/api_logs.txt (403 Forbidden)
- [ ] **rate_limit.json skyddad** - curl -I https://ditt-domän.com/rate_limit.json (403 Forbidden)

### **Testa .htaccess:**
- [ ] **Säkerhetsheaders aktiva** - Kontrollera i webbläsarens dev tools
- [ ] **Gzip-komprimering** - Kontrollera i Network-tab
- [ ] **Cache-headers** - Kontrollera i Network-tab

## 🧮 Funktionalitetstester

### **Frontend-tester:**
- [ ] **Sidan laddas** - https://ditt-domän.com
- [ ] **Inga JavaScript-fel** - Kontrollera Console
- [ ] **CSS laddas korrekt** - Stilar visas
- [ ] **Responsiv design** - Fungerar på mobil
- [ ] **Professor-avatar** - Visas och animeras

### **API-tester:**
- [ ] **API svarar** - POST till /api.php
- [ ] **GPT-5-mini fungerar** - Eller fallback till GPT-4o-mini
- [ ] **Rate limiting** - Testa med flera requests
- [ ] **Input-validering** - Testa med ogiltig input
- [ ] **CORS fungerar** - Inga CORS-fel

### **Matematik-tester:**
- [ ] **Enkel addition** - "Vad är 2 + 2?"
- [ ] **Algebra** - "Lös ekvationen 2x + 5 = 13"
- [ ] **Geometri** - "Vad är arean av en cirkel med radie 5 cm?"
- [ ] **Procent** - "Hur räknar jag ut 25% av 200 kr?"

## 📊 Prestanda-tester

### **Response times:**
- [ ] **API-svar** - Under 5 sekunder
- [ ] **Sidans laddning** - Under 3 sekunder
- [ ] **CSS/JS laddning** - Under 1 sekund
- [ ] **Bildladdning** - Professor-avatar snabbt

### **Load testing:**
- [ ] **Flera samtidiga användare** - Testa med 5+ requests
- [ ] **Rate limiting** - Fungerar korrekt
- [ ] **Memory usage** - Inga memory leaks
- [ ] **Error handling** - Graceful degradation

## 🔧 One.com Specifika Tester

### **PHP-konfiguration:**
- [ ] **PHP version** - 7.4+ (kontrollera i phpinfo())
- [ ] **Memory limit** - Minst 128MB
- [ ] **Execution time** - Minst 60 sekunder
- **Upload limits** - Minst 10MB
- [ ] **CURL aktiverat** - För OpenAI API-anrop

### **Apache-moduler:**
- [ ] **mod_rewrite** - För .htaccess
- [ ] **mod_headers** - För säkerhetsheaders
- [ ] **mod_deflate** - För komprimering

## 📱 Cross-Platform Tester

### **Webbläsare:**
- [ ] **Chrome** - Fungerar korrekt
- [ ] **Firefox** - Fungerar korrekt
- [ ] **Safari** - Fungerar korrekt
- [ ] **Edge** - Fungerar korrekt

### **Enheter:**
- [ ] **Desktop** - Full funktionalitet
- [ ] **Tablet** - Responsiv design
- [ ] **Mobil** - Touch-friendly interface

## 🚨 Felsökningschecklista

### **Om något inte fungerar:**
- [ ] **Kontrollera one.com loggar** - PHP-fel
- [ ] **Verifiera API-nyckel** - I OpenAI dashboard
- [ ] **Testa CORS-inställningar** - Uppdatera allowed_origins
- [ ] **Kontrollera .htaccess** - mod_rewrite aktiverat
- [ ] **Verifiera filbehörigheter** - Rätt permissions

### **Vanliga problem:**
- [ ] **500 Internal Server Error** - Kontrollera PHP-fel
- [ ] **CORS-fel** - Uppdatera config.php
- [ ] **API-nyckel fungerar inte** - Verifiera i OpenAI
- [ ] **.htaccess fungerar inte** - Kontrollera mod_rewrite

## ✅ Slutverifiering

### **Allt fungerar:**
- [ ] **Appen tillgänglig** - https://ditt-domän.com
- [ ] **AI svarar** - Matematikfrågor fungerar
- [ ] **Säkerhet aktiv** - config.php skyddad
- [ ] **Prestanda bra** - Snabba svar
- [ ] **Inga fel** - Console ren
- [ ] **Responsiv** - Fungerar på alla enheter

### **Dokumentation:**
- [ ] **README uppdaterad** - Med deployment-info
- [ ] **ONE_COM_DEPLOYMENT.md** - Komplett guide
- [ ] **DEPLOYMENT_CHECKLIST.md** - Denna checklista
- [ ] **Git committat** - Alla ändringar sparade

---

## 🎉 **Deployment Slutförd!**

**Din MatteProfessor är nu live på one.com och redo att hjälpa elever med matematik! 🎓✨**
