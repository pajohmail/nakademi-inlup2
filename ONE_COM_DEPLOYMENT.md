# 🚀 MatteProfessor - One.com Deployment Guide

## 📋 Steg-för-steg guide för one.com

### **1. Förberedelser**

#### **Kontrollera one.com-krav:**
- ✅ **PHP 7.4+** (MatteProfessor kräver PHP 7.4+)
- ✅ **Apache med mod_rewrite** (för .htaccess)
- ✅ **SSL-certifikat** (för HTTPS)
- ✅ **FTP/SFTP-åtkomst**

#### **Förbered filer:**
```bash
# Skapa deployment-mapp
mkdir matteprofessor-deploy
cp -r *.html *.css *.js *.php .htaccess .gitignore matteprofessor-deploy/
# VIKTIGT: Kopiera INTE config.php (skapas på servern)
```

### **2. Ladda upp filer till one.com**

#### **Via FTP/SFTP:**
1. **Anslut till one.com** via FTP/SFTP
2. **Navigera till public_html** (eller din webbsida-mapp)
3. **Ladda upp filer:**
   - `index.html`
   - `script.js`
   - `styles.css`
   - `api.php`
   - `.htaccess`
   - `.gitignore`
   - `README.md` (valfritt)
   - **INTE** `config.php` (skapas på servern)

#### **Filstruktur på one.com:**
```
public_html/
├── index.html
├── script.js
├── styles.css
├── api.php
├── .htaccess
├── .gitignore
└── config.php (skapas på servern)
```

### **3. .htaccess Felsökning (VIKTIGT!)**

#### **Problem: 500 Internal Server Error**
Om du får 500-fel på HTML-filer, följ denna stegvisa process:

#### **Steg 1: Testa utan .htaccess**
1. **Ta bort .htaccess** från servern (eller byt namn till `.htaccess.backup`)
2. **Testa:** `https://din-domän.one.com/index.html`
3. **Om det fungerar** → problemet är med .htaccess

#### **Steg 2: Använd minimal .htaccess**
1. **Ladda upp** `.htaccess.minimal` som `.htaccess`
2. **Testa igen**
3. **Om det fungerar** → gradvis lägg till funktioner

#### **Steg 3: Använd full .htaccess**
1. **Ladda upp** `.htaccess.onecom` som `.htaccess`
2. **Testa igen**
3. **Om det fungerar** → alla säkerhetsfunktioner aktiva

#### **Vanliga .htaccess-problem på one.com:**
- `ServerTokens` och `ServerSignature` (server-nivå direktiv)
- Blandning av Apache 2.2 och 2.4 syntax
- `RequireAll` block som inte stöds
- `mod_headers` eller `mod_deflate` inte aktiverat

#### **Lösning:**
Använd `.htaccess.onecom` som är optimerad för one.com!

### **4. Skapa config.php på one.com**

#### **Via one.com File Manager:**
1. **Logga in** på one.com kontrollpanel
2. **Gå till File Manager**
3. **Skapa ny fil** `config.php`
4. **Klistra in följande kod:**

```php
<?php
/**
 * MatteProfessor API Konfiguration för one.com
 * 
 * VIKTIGT: Lägg aldrig denna fil i versionskontroll (Git)!
 */

return [
    // OpenAI API-inställningar
    'openai_api_key' => 'sk-proj-DIN-RIKTIGA-API-NYCKEL-HÄR',
    'openai_api_url' => 'https://api.openai.com/v1/chat/completions',
    
    // Säkerhetsinställningar
    'rate_limit_requests_per_minute' => 10,
    'rate_limit_window_seconds' => 60,
    'max_message_length' => 2000,
    'max_conversation_history' => 20,
    
    // Debug-inställningar
    'enable_logging' => true,
    'log_file' => 'api_logs.txt',
    
    // CORS-inställningar för one.com
    'allowed_origins' => [
        'http://localhost',
        'http://127.0.0.1',
        'https://ditt-domännamn.one.com',
        'https://www.ditt-domännamn.one.com'
    ],
    
    // Timeout-inställningar
    'curl_timeout' => 30,
    'max_execution_time' => 60
];
```

### **4. Konfigurera säkerhet**

#### **Kontrollera .htaccess:**
- ✅ **Verifiera att .htaccess laddades upp**
- ✅ **Testa att config.php är skyddad** (ska ge 403 Forbidden)

#### **Testa säkerhet:**
```bash
# Testa att config.php är skyddad
curl -I https://ditt-domännamn.one.com/config.php
# Ska returnera 403 Forbidden
```

### **5. Testa deployment**

#### **Steg 1: Använd deployment-test.html**
1. **Ladda upp** `deployment-test.html` till servern
2. **Öppna** `https://din-domän.one.com/deployment-test.html`
3. **Kör alla tester** för att verifiera funktionalitet

#### **Steg 2: Grundläggande test**
1. **Öppna** `https://din-domän.one.com/index.html`
2. **Kontrollera** att sidan laddas
3. **Kontrollera** att CSS och JavaScript laddas

#### **Steg 3: API-test**
1. **Skriv en mattefråga** i chatten
2. **Kontrollera** att API svarar
3. **Kontrollera** att svaret är korrekt

#### **Steg 4: Säkerhetstest**
1. **Försök komma åt** `https://din-domän.one.com/config.php`
2. **Kontrollera** att du får 403 Forbidden
3. **Kontrollera** att loggfiler är skyddade

#### **Testa API:et:**
```bash
curl -X POST https://ditt-domännamn.one.com/api.php \
  -H "Content-Type: application/json" \
  -d '{"message": "Vad är 2 + 2?"}'
```

### **6. One.com specifika inställningar**

#### **PHP-inställningar:**
- **Memory limit**: Minst 128MB
- **Execution time**: Minst 60 sekunder
- **Upload max**: Minst 10MB
- **Post max**: Minst 10MB

#### **Apache-moduler:**
- ✅ **mod_rewrite** (för .htaccess)
- ✅ **mod_headers** (för säkerhetsheaders)
- ✅ **mod_deflate** (för komprimering)

### **7. Felsökning**

#### **Vanliga problem:**

**Problem**: 500 Internal Server Error
**Lösning**: Kontrollera PHP-fel i one.com loggar

**Problem**: CORS-fel
**Lösning**: Uppdatera `allowed_origins` i config.php

**Problem**: API-nyckel fungerar inte
**Lösning**: Verifiera API-nyckel i OpenAI dashboard

**Problem**: .htaccess fungerar inte
**Lösning**: Kontrollera att mod_rewrite är aktiverat

### **8. Prestanda-optimering**

#### **One.com optimeringar:**
- ✅ **Gzip-komprimering** (via .htaccess)
- ✅ **Cache-headers** (via .htaccess)
- ✅ **Minifiering** (valfritt för produktion)

#### **Monitoring:**
- **API-användning**: Kontrollera `api_logs.txt`
- **Rate limiting**: Kontrollera `rate_limit.json`
- **PHP-fel**: Kontrollera one.com error logs

### **9. Säkerhetschecklista**

#### **Före publicering:**
- [ ] `config.php` skapad på servern (inte i Git)
- [ ] API-nyckel korrekt konfigurerad
- [ ] CORS-domäner uppdaterade
- [ ] .htaccess fungerar
- [ ] SSL-certifikat aktivt
- [ ] Testa att config.php inte är tillgänglig

#### **Efter publicering:**
- [ ] Appen fungerar på HTTPS
- [ ] API-anrop fungerar
- [ ] Rate limiting fungerar
- [ ] Inga fel i webbläsarens konsol
- [ ] Säkerhetsheaders aktiva

### **10. Support och underhåll**

#### **One.com support:**
- **Teknisk support**: Via one.com kontrollpanel
- **Dokumentation**: one.com help center
- **Status**: one.com status page

#### **MatteProfessor underhåll:**
- **Loggar**: Kontrollera `api_logs.txt`
- **Uppdateringar**: Följ Git repository
- **Säkerhet**: Regelbunden kontroll av .htaccess

---

## 🎯 **Sammanfattning**

### **Vad som behöver göras:**
1. **Uppdatera CORS** i config.php med din one.com-domän
2. **Ladda upp filer** (utan config.php)
3. **Skapa config.php** på servern med din API-nyckel
4. **Testa appen** på din one.com-domän

### **Tid:**
- **Förberedelse**: 15 minuter
- **Upload**: 10 minuter
- **Konfiguration**: 10 minuter
- **Testning**: 15 minuter
- **Total**: ~50 minuter

**Din MatteProfessor är redo för one.com! 🚀**