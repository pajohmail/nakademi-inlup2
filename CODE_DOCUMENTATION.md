# 📚 MatteProfessor - Komplett Koddokumentation

## 🎯 Översikt

MatteProfessor är en säker matematikassistent som använder AI för att hjälpa elever i åk 7-9 med matematik. Appen består av en frontend (HTML/CSS/JavaScript) och en säker PHP backend som skyddar API-nycklar.

---

## 📁 Projektstruktur

```
nakademi_inlup2/
├── index.html              # Huvudsida med användargränssnitt
├── script.js               # Frontend JavaScript-logik
├── styles.css              # CSS-stilar och animationer
├── api.php                 # PHP backend API
├── config.php              # Konfiguration (känslig data)
├── .htaccess               # Apache säkerhetskonfiguration
├── .gitignore              # Git ignore-regler
├── README.md               # Projektbeskrivning
├── production-checklist.md # Deployment-guide
└── security-analysis.md    # Säkerhetsanalys
```

---

## 🌐 Frontend Dokumentation

### 📄 `index.html` - Huvudsida

**Syfte**: Skapar användargränssnittet för MatteProfessor-appen.

#### **Struktur**:
```html
<!DOCTYPE html>
<html lang="sv">
<head>
    <!-- Meta-taggar för responsiv design -->
    <!-- Google Fonts för typografi -->
    <!-- CSS-länk -->
</head>
<body>
    <div class="app-container">
        <!-- Header med app-titel -->
        <!-- Huvudinnehåll med chat och sidebar -->
        <!-- Loading overlay -->
    </div>
</body>
</html>
```

#### **Viktiga element**:

1. **Header**:
   - App-titel med animerad professor-avatar
   - Matematik-symbol (📐)
   - Undertitel för målgrupp

2. **Chat-container**:
   - Välkomstmeddelande med professor-avatar
   - Chat-meddelanden (dynamiskt)
   - Input-område med textarea och skicka-knapp

3. **Sidebar**:
   - Matteområden (algebra, geometri, etc.)
   - Snabbhjälp-knappar
   - Framstegsstatistik

4. **Loading overlay**:
   - Visas under AI-anrop
   - Spinner-animation

#### **Accessibility-funktioner**:
- `lang="sv"` för svenska
- Semantisk HTML-struktur
- ARIA-labels för skärmläsare
- Keyboard navigation support

---

### 🎨 `styles.css` - Stilar och Animationer

**Syfte**: Definierar visuell design, layout och animationer.

#### **CSS-arkitektur**:

1. **Reset och grundläggande styling**:
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

2. **Layout-system**:
   - Flexbox för responsiv design
   - Grid för komplexa layout
   - CSS Custom Properties för konsistent färgschema

3. **Komponenter**:

#### **Header-styling**:
```css
.header {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
}
```

#### **Professor-avatar (CSS-animationer)**:
```css
.professor-face {
    width: 60px;
    height: 60px;
    background: #fdbcb4;
    border-radius: 50%;
    animation: blink 3s infinite;
}

@keyframes blink {
    0%, 90%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(0.1); }
}
```

#### **Chat-meddelanden**:
```css
.message {
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
```

#### **Responsiv design**:
```css
@media (max-width: 768px) {
    .main-content { flex-direction: column; }
    .sidebar { width: 100%; order: -1; }
}
```

#### **Färgschema**:
- **Primär**: `#667eea` (blå)
- **Sekundär**: `#764ba2` (lila)
- **Accent**: `#f093fb` (rosa)
- **Text**: `#2d3748` (mörk grå)
- **Bakgrund**: Gradient `#667eea` till `#764ba2`

---

### ⚡ `script.js` - Frontend JavaScript

**Syfte**: Hanterar användarinteraktioner och API-kommunikation.

#### **Klass-struktur**:

```javascript
class MathProfessor {
    constructor() {
        // Initialisering
        this.apiUrl = 'api.php';  // Säker PHP API
        this.conversationHistory = [];
        this.questionsAsked = 0;
        this.conceptsLearned = 0;
    }
}
```

#### **Huvudmetoder**:

1. **`initializeElements()`**:
   - Hämtar DOM-element
   - Sätter upp referenser

2. **`setupEventListeners()`**:
   - Skicka-knapp klick
   - Enter-tangent för meddelanden
   - Kategori-knappar
   - Snabbhjälp-knappar

3. **`sendMessage()`**:
   - Validerar input
   - Visar loading
   - Anropar AI API
   - Hanterar fel

4. **`getAIResponse(message)`**:
   - Skickar POST-request till PHP API
   - Hanterar JSON-svar
   - Uppdaterar konversationshistorik

5. **`addMessage(content, sender)`**:
   - Skapar DOM-element för meddelanden
   - Formaterar innehåll
   - Scrollar till botten

6. **`formatMessage(content)`**:
   - Hanterar kodblock
   - Formaterar matematiska uttryck
   - Konverterar radbrytningar

#### **Säkerhetsfunktioner**:
- ✅ Ingen API-nyckel i frontend
- ✅ Input-validering
- ✅ Error handling
- ✅ XSS-skydd via innerHTML-säkerhet

#### **Användarupplevelse**:
- Loading-animationer
- Smooth scrolling
- Responsiv design
- Keyboard shortcuts
- Progress tracking

---

## 🔧 Backend Dokumentation

### 🛡️ `api.php` - PHP API Backend

**Syfte**: Säker backend som skyddar API-nycklar och hanterar OpenAI-anrop.

#### **Säkerhetsheaders**:
```php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

#### **Huvudfunktioner**:

1. **`validateInput($data)`**:
   - Kontrollerar meddelande-fält
   - Validerar längd (max 2000 tecken)
   - Returnerar fel om ogiltig input

2. **`checkRateLimit($ip)`**:
   - IP-baserad rate limiting
   - 10 requests per minut
   - Filbaserad lagring
   - Automatisk rensning av gamla entries

3. **`sendToOpenAI($message, $conversationHistory)`**:
   - CURL-anrop till OpenAI API
   - System prompt för matematikprofessor
   - Error handling
   - Timeout-hantering

4. **`logRequest($message, $response, $ip)`**:
   - Debug-loggning
   - Säker filhantering
   - Trunkering av långa meddelanden

#### **Säkerhetsåtgärder**:
- ✅ Rate limiting per IP
- ✅ Input-validering
- ✅ CORS-konfiguration
- ✅ Error handling utan information läckage
- ✅ Timeout-begränsningar

#### **Error handling**:
```php
try {
    // Huvudlogik
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Ett fel uppstod']);
    error_log('MatteProfessor API Error: ' . $e->getMessage());
}
```

---

### ⚙️ `config.php` - Konfiguration

**Syfte**: Centraliserad konfiguration för API-nycklar och inställningar.

#### **Konfigurationsstruktur**:
```php
return [
    // OpenAI API-inställningar
    'openai_api_key' => 'sk-proj-...',
    'openai_api_url' => 'https://api.openai.com/v1/chat/completions',
    
    // Säkerhetsinställningar
    'rate_limit_requests_per_minute' => 10,
    'max_message_length' => 2000,
    
    // CORS-inställningar
    'allowed_origins' => [
        'http://localhost',
        'https://yourdomain.com'
    ]
];
```

#### **Säkerhetsnoter**:
- ⚠️ **ALDRIG** committa till Git
- ⚠️ **ALDRIG** ladda upp till publika repos
- ✅ Lägg till i `.gitignore`
- ✅ Skapa direkt på servern i produktion

---

### 🔒 `.htaccess` - Apache Säkerhet

**Syfte**: Server-säkerhetskonfiguration för Apache.

#### **Säkerhetsheaders**:
```apache
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
```

#### **Filskydd**:
```apache
<Files "config.php">
    Order Allow,Deny
    Deny from all
</Files>
```

#### **Prestanda**:
- Gzip-komprimering
- Cache-kontroll
- Hotlinking-förhindring

---

## 🔄 Dataflöde

### 1. **Användarinteraktion**:
```
Användare skriver meddelande
    ↓
JavaScript validerar input
    ↓
POST-request till api.php
```

### 2. **Backend-hantering**:
```
api.php tar emot request
    ↓
Rate limiting kontroll
    ↓
Input-validering
    ↓
OpenAI API-anrop
    ↓
JSON-svar till frontend
```

### 3. **Frontend-visning**:
```
JavaScript tar emot svar
    ↓
Skapar DOM-element
    ↓
Visar meddelande med animation
    ↓
Uppdaterar progress
```

---

## 🛠️ Utvecklingsmiljö

### **Lokala krav**:
- PHP 7.4+ (testad med PHP 8.4.5)
- Apache med mod_rewrite
- Modern webbläsare med JavaScript

### **Starta utvecklingsserver**:
```bash
cd /home/paj/Dev/nakademi_inlup2
php -S localhost:8000
```

### **Debugging**:
- API-loggar: `api_logs.txt`
- Rate limiting: `rate_limit.json`
- PHP-fel: Server error log

---

## 🚀 Deployment

### **Produktionschecklista**:
1. ✅ Uppdatera CORS-domäner
2. ✅ Skapa `config.php` på servern
3. ✅ Verifiera `.htaccess` fungerar
4. ✅ Testa API-anrop
5. ✅ Kontrollera filbehörigheter

### **Säkerhetsverifiering**:
```bash
# Kontrollera att config.php inte är tillgänglig
curl -I https://yourdomain.com/config.php
# Ska returnera 403 Forbidden
```

---

## 📊 Prestanda

### **Optimeringar**:
- Gzip-komprimering
- CSS/JS minifiering (för produktion)
- Bildoptimering
- CDN för statiska filer

### **Monitoring**:
- API-användning via loggar
- Rate limiting statistik
- Error tracking

---

## 🔧 Felsökning

### **Vanliga problem**:

1. **API Error 500**:
   - Kontrollera `config.php` finns
   - Verifiera API-nyckel
   - Kontrollera PHP-fel i loggar

2. **CORS-fel**:
   - Uppdatera `allowed_origins` i config
   - Kontrollera `.htaccess` headers

3. **Rate limiting**:
   - Vänta 1 minut eller öka limit
   - Kontrollera `rate_limit.json` behörigheter

---

## 📈 Framtida förbättringar

### **Kort sikt**:
- HTTPS-tvång
- Bättre error messages
- Loading states för API-anrop

### **Lång sikt**:
- Redis för rate limiting
- Databas för användarstatistik
- A/B testing för prompts
- Multi-language support

---

## 📝 Kodstandarder

### **JavaScript**:
- ES6+ syntax
- Async/await för API-anrop
- Error handling med try-catch
- Kommentarer för komplex logik

### **PHP**:
- PSR-12 kodstandard
- Type hints där möjligt
- Omfattande error handling
- Säker filhantering

### **CSS**:
- BEM metodologi
- CSS Custom Properties
- Mobile-first design
- Accessibility considerations

---

**Denna dokumentation uppdateras kontinuerligt med nya funktioner och förbättringar.** 🚀
