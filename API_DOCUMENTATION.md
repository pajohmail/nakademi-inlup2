# 🔧 MatteProfessor API - Teknisk Dokumentation

## 📋 API Översikt

MatteProfessor API är en säker PHP backend som hanterar kommunikation mellan frontend och OpenAI API. Den skyddar API-nycklar och implementerar säkerhetsåtgärder.

---

## 🌐 Endpoints

### **POST /api.php**

**Syfte**: Skickar meddelande till AI-assistenten och får svar.

#### **Request Headers**:
```
Content-Type: application/json
```

#### **Request Body**:
```json
{
    "message": "Hur löser jag ekvationen 2x + 5 = 13?",
    "conversationHistory": [
        {
            "role": "user",
            "content": "Tidigare fråga"
        },
        {
            "role": "assistant", 
            "content": "Tidigare svar"
        }
    ]
}
```

#### **Response (Success - 200)**:
```json
{
    "success": true,
    "response": "För att lösa ekvationen 2x + 5 = 13, följer vi dessa steg:\n\n1. Subtrahera 5 från båda sidor:\n   2x + 5 - 5 = 13 - 5\n   2x = 8\n\n2. Dividera båda sidor med 2:\n   2x ÷ 2 = 8 ÷ 2\n   x = 4\n\nSvar: x = 4",
    "timestamp": 1698000000
}
```

#### **Response (Error - 400)**:
```json
{
    "error": "Meddelande krävs"
}
```

#### **Response (Rate Limited - 429)**:
```json
{
    "error": "För många requests. Vänta en stund och försök igen."
}
```

#### **Response (Server Error - 500)**:
```json
{
    "error": "Ett fel uppstod: [felmeddelande]"
}
```

---

## 🔒 Säkerhetsfunktioner

### **Rate Limiting**
- **Limit**: 10 requests per minut per IP
- **Implementation**: Filbaserad med tidsstämplar
- **Cleanup**: Automatisk rensning av gamla entries
- **Response**: HTTP 429 vid överskridning

### **Input Validation**
- **Message length**: Max 2000 tecken
- **Required fields**: `message` måste finnas
- **Trimming**: Automatisk borttagning av whitespace
- **JSON validation**: Korrekt parsing av request body

### **CORS Configuration**
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

### **Security Headers**
```php
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
```

---

## ⚙️ Konfiguration

### **config.php Structure**
```php
<?php
return [
    // OpenAI API-inställningar
    'openai_api_key' => 'sk-proj-...',
    'openai_api_url' => 'https://api.openai.com/v1/chat/completions',
    
    // Säkerhetsinställningar
    'rate_limit_requests_per_minute' => 10,
    'rate_limit_window_seconds' => 60,
    'max_message_length' => 2000,
    'max_conversation_history' => 20,
    
    // Debug-inställningar
    'enable_logging' => true,
    'log_file' => 'api_logs.txt',
    
    // CORS-inställningar
    'allowed_origins' => [
        'http://localhost',
        'http://127.0.0.1',
        'https://yourdomain.com'
    ],
    
    // Timeout-inställningar
    'curl_timeout' => 30,
    'max_execution_time' => 60
];
```

---

## 🔄 Dataflöde

### **1. Request Processing**
```
Client Request
    ↓
CORS Headers Check
    ↓
Rate Limiting Check
    ↓
Input Validation
    ↓
OpenAI API Call
    ↓
Response Formatting
    ↓
Client Response
```

### **2. Error Handling Flow**
```
Exception Thrown
    ↓
Error Logging
    ↓
HTTP Status Code
    ↓
JSON Error Response
    ↓
Client Error Display
```

---

## 📊 Logging

### **API Logs (api_logs.txt)**
```
2025-10-22 18:30:15 - IP: 127.0.0.1 - Message: Hur löser jag ekvationen... - Response length: 245
2025-10-22 18:30:45 - IP: 127.0.0.1 - Message: Vad är arean av en cirkel... - Response length: 189
```

### **Rate Limiting Data (rate_limit.json)**
```json
{
    "127.0.0.1_1698000000": 1698000000,
    "127.0.0.1_1698000001": 1698000001,
    "192.168.1.1_1698000002": 1698000002
}
```

### **PHP Error Logs**
```
[22-Oct-2025 18:30:15] MatteProfessor API Error: OpenAI API timeout
[22-Oct-2025 18:30:45] MatteProfessor API Error: Invalid API key
```

---

## 🛠️ Utvecklingsverktyg

### **Test API med cURL**
```bash
curl -X POST http://localhost:8000/api.php \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hur löser jag ekvationen 2x + 5 = 13?",
    "conversationHistory": []
  }'
```

### **Test Rate Limiting**
```bash
# Skicka 15 requests snabbt för att testa rate limiting
for i in {1..15}; do
  curl -X POST http://localhost:8000/api.php \
    -H "Content-Type: application/json" \
    -d '{"message": "Test message ' $i '"}'
done
```

### **Debug Mode**
```php
// I config.php
'enable_logging' => true,
'debug_mode' => true  // Lägg till för utveckling
```

---

## 📈 Prestanda

### **Response Times (GPT-5-mini med fallback)**
- **Primär modell**: GPT-5-mini (när tillgänglig)
- **Fallback modell**: GPT-4o-mini (om GPT-5-mini misslyckas)
- **Typisk**: 1-3 sekunder (snabbare än GPT-4)
- **Timeout**: 30 sekunder
- **Rate limit**: 10 requests/minut
- **Max tokens**: 2048 (förbättrade svar)

### **Intelligent Fallback System**
```php
// Försök GPT-5-mini först
$model = 'gpt-5-mini';

// Om GPT-5-mini misslyckas (HTTP 400), växla automatiskt till GPT-4o-mini
if ($model === 'gpt-5-mini' && $httpCode === 400) {
    $model = 'gpt-4o-mini';
    // Skicka igen med fallback-modell
}
```

### **Resursanvändning**
- **Memory**: 128MB limit
- **Execution time**: 60 sekunder
- **File size**: 10MB max POST

### **Optimeringar**
- Gzip-komprimering aktiverad
- Cache-headers för statiska filer
- Connection pooling för CURL

---

## 🚨 Felsökning

### **Vanliga fel**

#### **500 Internal Server Error**
```bash
# Kontrollera PHP-fel
tail -f /var/log/php_errors.log

# Kontrollera config.php
php -l config.php
```

#### **429 Too Many Requests**
```bash
# Kontrollera rate limiting
cat rate_limit.json

# Rensa rate limiting (utveckling)
rm rate_limit.json
```

#### **CORS-fel**
```javascript
// Kontrollera allowed_origins i config.php
// Uppdatera din domän
```

### **Debug Commands**
```bash
# Testa API direkt
php -f api.php

# Kontrollera syntax
php -l api.php

# Testa konfiguration
php -r "var_dump(include 'config.php');"
```

---

## 🔧 Anpassning

### **Ändra Rate Limiting**
```php
// I config.php
'rate_limit_requests_per_minute' => 20,  // Öka till 20
'rate_limit_window_seconds' => 60,       // 1 minut window
```

### **Ändra OpenAI Model**
```php
// I api.php, sendToOpenAI funktionen
'model' => 'gpt-5-mini',     // Primär: GPT-5-mini med fallback till GPT-4o-mini
// eller
'model' => 'gpt-4',          // Bättre kvalitet (mer kostnad)
```

### **Anpassa System Prompt**
```php
// I api.php, sendToOpenAI funktionen
$systemPrompt = "Du är en matematiklärare som...";
```

---

## 📋 Deployment Checklist

### **Före Produktion**
- [ ] Uppdatera CORS-domäner
- [ ] Skapa config.php på servern
- [ ] Testa API-anrop
- [ ] Verifiera .htaccess
- [ ] Kontrollera filbehörigheter

### **Säkerhetsverifiering**
```bash
# Testa att config.php är skyddad
curl -I https://yourdomain.com/config.php
# Ska returnera 403 Forbidden

# Testa rate limiting
# Skicka 15 requests och verifiera 429-svar
```

### **Monitoring**
```bash
# Övervaka API-användning
tail -f api_logs.txt

# Övervaka rate limiting
watch -n 1 'cat rate_limit.json | wc -l'

# Övervaka fel
tail -f /var/log/php_errors.log
```

---

## 🚀 Framtida Förbättringar

### **Kort sikt**
- Redis för rate limiting
- Bättre error messages
- Request/response logging

### **Lång sikt**
- Database integration
- User authentication
- Advanced analytics
- Multi-language support

---

**Denna API-dokumentation uppdateras med nya funktioner och förbättringar.** 🔧
