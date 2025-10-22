# MatteProfessor - Produktionschecklista

## 🔒 Säkerhet före publicering

### ✅ Konfiguration
- [ ] `config.php` innehåller din riktiga API-nyckel
- [ ] `config.php` är INTE i Git (kontrollera .gitignore)
- [ ] Lägg till din domän i `allowed_origins` i config.php
- [ ] Kontrollera att `.htaccess` är aktivt

### ✅ Filbehörigheter
```bash
# Sätt rätt behörigheter
chmod 644 config.php
chmod 644 .htaccess
chmod 755 api.php
chmod 644 *.html *.css *.js
```

### ✅ Testa lokalt
- [ ] Appen fungerar på localhost
- [ ] API-anrop fungerar (ingen 500-fel)
- [ ] Rate limiting fungerar
- [ ] Inga fel i webbläsarens konsol

### ✅ Produktionsinställningar
- [ ] Ändra `allowed_origins` till din riktiga domän
- [ ] Kontrollera att `config.php` inte är tillgänglig via webbläsare
- [ ] Verifiera att loggfiler inte är tillgängliga

## 🚀 Deployment-steg

### 1. Ladda upp filer
```bash
# Ladda upp alla filer UTAN config.php
# config.php ska skapas direkt på servern
```

### 2. Skapa config.php på servern
```php
<?php
return [
    'openai_api_key' => 'din-riktiga-nyckel-här',
    'openai_api_url' => 'https://api.openai.com/v1/chat/completions',
    // ... resten av konfigurationen
];
```

### 3. Verifiera säkerhet
- [ ] Testa att config.php inte är tillgänglig via webbläsare
- [ ] Kontrollera att .htaccess fungerar
- [ ] Testa API-anrop från din domän

## ⚠️ Viktiga säkerhetsnoter

- **ALDRIG** committa config.php till Git
- **ALDRIG** ladda upp config.php med API-nyckeln
- **ALDRIG** dela din API-nyckel offentligt
- **ALDRIG** lämna debug-läge på i produktion
