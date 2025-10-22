# 🛠️ MatteProfessor - Utvecklarhandbok

## 🎯 Översikt

Denna guide förklarar hur du utvecklar, anpassar och förbättrar MatteProfessor-appen. Perfekt för utvecklare som vill förstå koden eller lägga till nya funktioner.

---

## 🏗️ Arkitektur

### **Frontend (Client-side)**
```
index.html (UI Structure)
    ↓
styles.css (Visual Design)
    ↓
script.js (User Interactions)
    ↓
API Call to api.php
```

### **Backend (Server-side)**
```
api.php (Request Handler)
    ↓
config.php (Configuration)
    ↓
OpenAI API (AI Processing)
```

### **Säkerhetslager**
```
.htaccess (Server Security)
    ↓
Rate Limiting (Abuse Prevention)
    ↓
Input Validation (Data Safety)
```

---

## 🔧 Utvecklingsmiljö

### **Krav**
- **PHP**: 7.4+ (testad med 8.4.5)
- **Webbserver**: Apache med mod_rewrite
- **Webbläsare**: Modern JavaScript-support
- **OpenAI API**: Giltig API-nyckel

### **Snabbstart**
```bash
# Klona projektet
git clone [repository-url]
cd nakademi_inlup2

# Starta utvecklingsserver
php -S localhost:8000

# Öppna i webbläsare
open http://localhost:8000
```

---

## 📁 Kodstruktur

### **Frontend-filer**

#### **index.html**
```html
<!-- Huvudstruktur -->
<div class="app-container">
    <header class="header">
        <!-- App-titel och navigation -->
    </header>
    
    <main class="main-content">
        <div class="chat-container">
            <!-- Chat-meddelanden -->
            <div class="input-container">
                <!-- Input-formulär -->
            </div>
        </div>
        
        <aside class="sidebar">
            <!-- Kategorier och snabbhjälp -->
        </aside>
    </main>
</div>
```

#### **script.js - Huvudklass**
```javascript
class MathProfessor {
    constructor() {
        // Initialisering
        this.apiUrl = 'api.php';
        this.conversationHistory = [];
        this.questionsAsked = 0;
        this.conceptsLearned = 0;
    }
    
    // Huvudmetoder
    async sendMessage() { /* ... */ }
    async getAIResponse(message) { /* ... */ }
    addMessage(content, sender) { /* ... */ }
}
```

#### **styles.css - Designsystem**
```css
/* Grundläggande styling */
* { box-sizing: border-box; }

/* Layout */
.app-container { /* ... */ }
.main-content { display: flex; }

/* Komponenter */
.message { /* Chat-meddelanden */ }
.professor-avatar { /* Animerad avatar */ }
.category-btn { /* Kategori-knappar */ }

/* Animationer */
@keyframes slideIn { /* ... */ }
@keyframes blink { /* ... */ }
```

### **Backend-filer**

#### **api.php - API-hantering**
```php
<?php
// Säkerhetsheaders
header('Content-Type: application/json');

// Huvudfunktioner
function validateInput($data) { /* ... */ }
function checkRateLimit($ip) { /* ... */ }
function sendToOpenAI($message, $history) { /* ... */ }

// Request-hantering
try {
    // Huvudlogik
} catch (Exception $e) {
    // Felhantering
}
?>
```

#### **config.php - Konfiguration**
```php
<?php
return [
    'openai_api_key' => 'sk-proj-...',
    'rate_limit_requests_per_minute' => 10,
    'max_message_length' => 2000,
    'allowed_origins' => [
        'http://localhost',
        'https://yourdomain.com'
    ]
];
?>
```

---

## 🚀 Lägg till nya funktioner

### **1. Ny kategori i sidebar**

#### **HTML (index.html)**
```html
<button class="category-btn" data-category="trigonometri">
    📐 Trigonometri
</button>
```

#### **JavaScript (script.js)**
```javascript
// I sendCategoryMessage()
const categoryMessages = {
    // ... befintliga kategorier
    trigonometri: "Förklara trigonometri för mig, börja med grunderna!"
};
```

#### **CSS (styles.css)**
```css
.category-btn[data-category="trigonometri"] {
    background: linear-gradient(135deg, #your-color, #your-color-2);
}
```

### **2. Ny snabbhjälp-knapp**

#### **HTML**
```html
<button class="quick-btn" data-question="Vad är sinus och cosinus?">
    Trigonometri
</button>
```

#### **JavaScript**
```javascript
// Event listener läggs automatiskt till av setupEventListeners()
// Ingen extra kod behövs!
```

### **3. Förbättra AI-svar**

#### **System Prompt (api.php)**
```php
$systemPrompt = "Du är en matematikprofessor som hjälper elever i åldern 13–15 år.

**Nya instruktioner:**
- Använd gärna visuella exempel
- Förklara varför varje steg behövs
- Ge alternativa lösningsmetoder

// ... resten av prompten
";
```

### **4. Lägg till progress tracking**

#### **JavaScript**
```javascript
// I updateProgress()
this.conceptsLearned++; // När användaren lär sig något nytt

// Ny metod
trackConceptLearned(concept) {
    this.conceptsLearned++;
    this.saveProgress();
    this.showConceptNotification(concept);
}
```

---

## 🎨 Anpassa design

### **Färgschema ändra**

#### **CSS Custom Properties**
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    --text-color: #2d3748;
    --background-gradient: linear-gradient(135deg, #667eea, #764ba2);
}
```

### **Nya animationer**

#### **CSS**
```css
@keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
}

.new-animation {
    animation: bounce 2s infinite;
}
```

### **Responsiv design**

#### **Media Queries**
```css
@media (max-width: 768px) {
    .main-content { flex-direction: column; }
    .sidebar { width: 100%; order: -1; }
}

@media (max-width: 480px) {
    .app-title { font-size: 1.8rem; }
    .message-content { max-width: 95%; }
}
```

---

## 🔒 Säkerhetsförbättringar

### **1. Förbättra rate limiting**

#### **Redis-baserad (för produktion)**
```php
// I api.php
function checkRateLimitRedis($ip) {
    $redis = new Redis();
    $redis->connect('127.0.0.1', 6379);
    
    $key = "rate_limit:$ip";
    $current = $redis->incr($key);
    
    if ($current === 1) {
        $redis->expire($key, 60);
    }
    
    return $current <= 10;
}
```

### **2. Input sanitization**

#### **PHP**
```php
function sanitizeInput($input) {
    // HTML-encoding
    $input = htmlspecialchars($input, ENT_QUOTES, 'UTF-8');
    
    // Trim whitespace
    $input = trim($input);
    
    // Remove potential XSS
    $input = strip_tags($input);
    
    return $input;
}
```

### **3. HTTPS-tvång**

#### **.htaccess**
```apache
# Tvinga HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## 📊 Prestandaoptimering

### **1. CSS/JS minifiering**

#### **Build script**
```bash
#!/bin/bash
# minify.sh

# Minifiera CSS
npx clean-css-cli styles.css -o styles.min.css

# Minifiera JS
npx terser script.js -o script.min.js

# Ersätt i HTML
sed -i 's/styles\.css/styles.min.css/g' index.html
sed -i 's/script\.js/script.min.js/g' index.html
```

### **2. Bildoptimering**

#### **WebP-support**
```html
<picture>
    <source srcset="professor.webp" type="image/webp">
    <img src="professor.png" alt="Professor">
</picture>
```

### **3. Caching**

#### **.htaccess**
```apache
# Cache statiska filer
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## 🧪 Testing

### **1. Unit tests (PHP)**

#### **test_api.php**
```php
<?php
// Test API-funktioner
function testValidateInput() {
    $validInput = ['message' => 'Test message'];
    $result = validateInput($validInput);
    assert($result === null, 'Valid input should pass');
}

function testRateLimit() {
    $ip = '127.0.0.1';
    $result = checkRateLimit($ip);
    assert($result === true, 'First request should pass');
}
?>
```

### **2. Frontend testing**

#### **test_frontend.html**
```html
<!DOCTYPE html>
<html>
<head>
    <title>MatteProfessor Tests</title>
</head>
<body>
    <script>
        // Test API-anrop
        async function testAPI() {
            const response = await fetch('api.php', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({message: 'Test message'})
            });
            
            const data = await response.json();
            console.assert(data.success === true, 'API should return success');
        }
        
        testAPI();
    </script>
</body>
</html>
```

### **3. Load testing**

#### **load_test.sh**
```bash
#!/bin/bash
# Testa rate limiting
for i in {1..15}; do
    curl -X POST http://localhost:8000/api.php \
        -H "Content-Type: application/json" \
        -d '{"message": "Test message ' $i '"}' &
done
wait
```

---

## 🚀 Deployment

### **1. Produktionsserver**

#### **Apache Virtual Host**
```apache
<VirtualHost *:443>
    ServerName yourdomain.com
    DocumentRoot /var/www/matteprofessor
    
    # SSL-konfiguration
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/key.pem
    
    # Säkerhetsheaders
    Header always set Strict-Transport-Security "max-age=31536000"
</VirtualHost>
```

### **2. CI/CD Pipeline**

#### **GitHub Actions (.github/workflows/deploy.yml)**
```yaml
name: Deploy MatteProfessor

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        run: |
          rsync -avz --exclude='config.php' . user@server:/var/www/matteprofessor/
```

### **3. Monitoring**

#### **Health check**
```php
<?php
// health_check.php
header('Content-Type: application/json');

$checks = [
    'config_exists' => file_exists('config.php'),
    'api_accessible' => true,
    'rate_limit_working' => true
];

echo json_encode($checks);
?>
```

---

## 📈 Analytics

### **1. Användarstatistik**

#### **JavaScript tracking**
```javascript
// I script.js
trackEvent(eventName, data) {
    // Skicka till analytics-tjänst
    fetch('/analytics.php', {
        method: 'POST',
        body: JSON.stringify({
            event: eventName,
            data: data,
            timestamp: Date.now()
        })
    });
}

// Användning
trackEvent('question_asked', {
    category: 'algebra',
    question_length: message.length
});
```

### **2. Performance monitoring**

#### **API response times**
```php
// I api.php
$startTime = microtime(true);

// ... API-logik ...

$endTime = microtime(true);
$responseTime = ($endTime - $startTime) * 1000;

logRequest($message, $response, $ip, $responseTime);
```

---

## 🔮 Framtida funktioner

### **Kort sikt**
- [ ] Användarautentisering
- [ ] Favoriter och bokmärken
- [ ] Export av konversationer
- [ ] Mörkt tema

### **Lång sikt**
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Matematik-symboler i chat
- [ ] Grupparbete-funktioner

### **Tekniska förbättringar**
- [ ] Database integration
- [ ] Real-time collaboration
- [ ] Advanced AI models
- [ ] Mobile app

---

## 📚 Resurser

### **Dokumentation**
- [OpenAI API Docs](https://platform.openai.com/docs)
- [PHP Manual](https://www.php.net/manual/)
- [Apache Documentation](https://httpd.apache.org/docs/)

### **Verktyg**
- [Postman](https://www.postman.com/) - API-testing
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)
- [PHPStorm](https://www.jetbrains.com/phpstorm/) - IDE

### **Säkerhet**
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PHP Security](https://www.php.net/manual/en/security.php)

---

**Lycka till med utvecklingen! 🚀**
