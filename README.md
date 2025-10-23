# MatteProfessor - Säker PHP API

En säker matematikassistent med skyddade API-nycklar via PHP backend.

## 🚀 Funktioner

- **Säker API-hantering**: OpenAI API-nycklar skyddade via PHP backend med GPT-5-mini (fallback till GPT-4o-mini)
- **Rate limiting**: Förhindrar missbruk med begränsade requests per minut
- **CORS-säkerhet**: Säker kommunikation mellan frontend och backend
- **Input-validering**: Säker hantering av användardata
- **Loggning**: Spårning av API-användning för debugging

## 📁 Projektstruktur

```
nakademi_inlup2/
├── index.html          # Huvudsida
├── script.js          # Frontend JavaScript (uppdaterad för PHP API)
├── styles.css         # CSS-stilar
├── api.php            # PHP API backend
├── config.php         # Konfiguration (LÄGG INTE I GIT!)
├── .htaccess          # Apache säkerhetskonfiguration
├── .gitignore         # Git ignore-fil
└── README.md          # Denna fil
```

## ⚙️ Installation

### 1. Ladda ner projektet
```bash
git clone [repository-url]
cd nakademi_inlup2
```

### 2. Konfigurera API-nycklar
1. Kopiera `config.php` och redigera den:
```php
'openai_api_key' => 'din-riktiga-openai-api-nyckel-här',
```

2. **VIKTIGT**: Lägg aldrig `config.php` i Git! Den är redan i `.gitignore`.

### 3. Säkerhetsinställningar
- Kontrollera att `.htaccess` är aktivt
- Verifiera att `config.php` inte är tillgänglig via webbläsare
- Ställ in rätt filbehörigheter (644 för config.php)

## 🔒 Säkerhetsfunktioner

### API-säkerhet
- **Dolda API-nycklar**: OpenAI-nycklar exponeras aldrig i frontend
- **Rate limiting**: Max 10 requests per minut per IP
- **Input-validering**: Kontrollerar meddelandelängd och format
- **CORS-skydd**: Begränsar tillåtna domäner

### Server-säkerhet
- **Säkerhetsheaders**: XSS, CSRF och clickjacking-skydd
- **Filskydd**: Känsliga filer blockeras från direktåtkomst
- **Error-hantering**: Säker felhantering utan information läckage

## 🚀 Användning

### **Lokal utveckling:**
1. **Starta webbservern** (Apache med PHP)
2. **Öppna** `index.html` i webbläsaren
3. **Ställ mattefrågor** - API-nycklarna är säkert skyddade!

### **Produktionsdeployment:**
- **One.com**: Se [ONE_COM_DEPLOYMENT.md](ONE_COM_DEPLOYMENT.md) för steg-för-steg guide
- **Checklista**: Använd [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) för säker deployment
- **Konfiguration**: Kopiera `config.example.php` till `config.php` och uppdatera

## 📊 API-endpoints

### POST /api.php
Skickar meddelande till AI-assistenten.

**Request:**
```json
{
    "message": "Hur löser jag ekvationen 2x + 5 = 13?",
    "conversationHistory": [
        {"role": "user", "content": "Tidigare fråga"},
        {"role": "assistant", "content": "Tidigare svar"}
    ]
}
```

**Response:**
```json
{
    "success": true,
    "response": "AI-svar här...",
    "timestamp": 1234567890
}
```

## 🛠️ Utveckling

### Lokal utveckling
```bash
# Starta PHP inbyggda server
php -S localhost:8000

# Eller använd Apache/XAMPP
# Placera filerna i htdocs-mappen
```

### Debugging
- API-loggar sparas i `api_logs.txt`
- Rate limiting-data i `rate_limit.json`
- PHP-fel loggas enligt server-konfiguration

## 🔧 Konfiguration

### config.php inställningar
```php
'rate_limit_requests_per_minute' => 10,  // Max requests per minut
'max_message_length' => 2000,            // Max meddelandelängd
'curl_timeout' => 30,                    // API timeout
```

### .htaccess anpassning
Redigera `.htaccess` för att lägga till din domän i CORS-inställningar.

## 📝 Säkerhetschecklista

- [ ] `config.php` är inte i Git
- [ ] API-nycklar är korrekt konfigurerade
- [ ] `.htaccess` är aktivt
- [ ] Rate limiting fungerar
- [ ] CORS-inställningar är korrekta
- [ ] Loggfiler är skyddade

## 🆘 Felsökning

### Vanliga problem

**"API Error: 500"**
- Kontrollera att `config.php` finns och är korrekt konfigurerad
- Verifiera att PHP har rätt behörigheter

**"Rate limit exceeded"**
- Vänta en minut eller öka rate limit i konfigurationen

**"CORS error"**
- Lägg till din domän i `allowed_origins` i `config.php`

## 📄 Licens

Detta projekt är utvecklat för utbildningssyfte. Använd på egen risk.

## 🤝 Bidrag

Förslag och förbättringar välkomnas! Skapa en issue eller pull request.

---

**Viktigt**: Glöm aldrig att skydda dina API-nycklar och aldrig committa känslig konfiguration till Git!
