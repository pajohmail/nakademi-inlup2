# 🚀 MatteProfessor - GitHub Setup Guide

## 📋 Steg för att pusha till GitHub

### **1. Skapa GitHub Repository**

1. **Gå till GitHub**: [github.com](https://github.com)
2. **Klicka "New repository"** (grön knapp)
3. **Repository namn**: `matteprofessor` eller `nakademi-inlup2`
4. **Beskrivning**: "Säker matematikassistent med PHP API för åk 7-9"
5. **Välj Public** (eller Private om du vill)
6. **VIKTIGT**: Kryssa INTE i "Add README" (vi har redan en)
7. **Klicka "Create repository"**

### **2. Lägg till Remote och Push**

När du har skapat repositoryt, kör dessa kommandon i terminalen:

```bash
# Lägg till GitHub som remote (ersätt med din URL)
git remote add origin https://github.com/DITT-ANVÄNDARNAMN/matteprofessor.git

# Pusha till GitHub
git push -u origin master
```

### **3. Alternativ: Använd SSH (rekommenderat)**

Om du har SSH-nycklar konfigurerade:

```bash
# SSH-version (ersätt med din SSH-URL)
git remote add origin git@github.com:DITT-ANVÄNDARNAMN/matteprofessor.git

# Pusha till GitHub
git push -u origin master
```

---

## 🔒 Säkerhetsnoter

### **Viktigt för GitHub:**
- ✅ **config.php är INTE committad** (skyddad av .gitignore)
- ✅ **API-nycklar är säkra** (aldrig exponerade)
- ✅ **Känsliga filer skyddade** (loggar, rate limiting)

### **Filer som INTE pushas:**
- `config.php` - Innehåller API-nycklar
- `api_logs.txt` - Debug-loggar
- `rate_limit.json` - Rate limiting-data
- `*.log` - Alla loggfiler

---

## 📁 Vad som pushas till GitHub:

### **Kod-filer:**
- `index.html` - Huvudsida
- `script.js` - Frontend JavaScript
- `styles.css` - CSS-stilar
- `api.php` - PHP backend
- `.htaccess` - Apache-konfiguration

### **Dokumentation:**
- `README.md` - Projektöversikt
- `USER_GUIDE.md` - Användarhandbok
- `CODE_DOCUMENTATION.md` - Koddokumentation
- `API_DOCUMENTATION.md` - API-referens
- `DEVELOPER_GUIDE.md` - Utvecklarhandbok
- `security-analysis.md` - Säkerhetsanalys
- `production-checklist.md` - Deployment-guide
- `DOCUMENTATION_INDEX.md` - Dokumentationsindex

### **Säkerhet:**
- `.gitignore` - Git ignore-regler
- `GITHUB_SETUP.md` - Denna guide

---

## 🎯 Efter push till GitHub

### **1. Verifiera att allt pushades:**
- Gå till din GitHub repository
- Kontrollera att alla filer finns
- Verifiera att `config.php` INTE finns (säkerhet!)

### **2. Lägg till GitHub Pages (valfritt):**
1. Gå till **Settings** i din repository
2. Scrolla ner till **Pages**
3. Välj **Source: Deploy from a branch**
4. Välj **Branch: master**
5. Klicka **Save**

### **3. Uppdatera README med live-demo:**
```markdown
## 🚀 Live Demo
[MatteProfessor Live](https://ditt-användarnamn.github.io/matteprofessor/)
```

---

## 🔧 Felsökning

### **Om push misslyckas:**

#### **Authentication Error:**
```bash
# Använd personal access token istället för lösenord
git remote set-url origin https://DITT-TOKEN@github.com/DITT-ANVÄNDARNAMN/matteprofessor.git
```

#### **Permission Denied:**
```bash
# Kontrollera att du har rätt behörigheter till repositoryt
# Eller använd SSH istället för HTTPS
```

#### **Repository Already Exists:**
```bash
# Om du redan har en repository med samma namn
git remote add origin https://github.com/DITT-ANVÄNDARNAMN/matteprofessor.git
git push -u origin master --force
```

---

## 📊 Repository Status

### **Före push:**
- ✅ Lokal Git repository initierad
- ✅ Alla filer committade
- ✅ Säkerhetsfiler skyddade

### **Efter push:**
- ✅ GitHub repository skapad
- ✅ Alla filer synkroniserade
- ✅ Dokumentation tillgänglig online
- ✅ Säkerhetsfiler förblir lokala

---

**Lycka till med GitHub-push! 🚀**
