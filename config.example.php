<?php
/**
 * MatteProfessor API Konfiguration - Exempel
 * 
 * INSTRUKTIONER:
 * 1. Kopiera denna fil till config.php
 * 2. Ersätt 'YOUR_OPENAI_API_KEY_HERE' med din riktiga API-nyckel
 * 3. Uppdatera 'allowed_origins' med din domän
 * 4. ALDRIG committa config.php till Git!
 */

return [
    // OpenAI API-inställningar
    'openai_api_key' => 'YOUR_OPENAI_API_KEY_HERE', // Ersätt med din riktiga API-nyckel
    'openai_api_url' => 'https://api.openai.com/v1/chat/completions',
    
    // Säkerhetsinställningar
    'rate_limit_requests_per_minute' => 10,
    'rate_limit_window_seconds' => 60,
    'max_message_length' => 2000,
    'max_conversation_history' => 20,
    
    // Debug-inställningar
    'enable_logging' => true,
    'log_file' => 'api_logs.txt',
    
    // CORS-inställningar - UPPDATERA FÖR DIN DOMÄN
    'allowed_origins' => [
        'http://localhost',
        'http://127.0.0.1',
        'https://ditt-domännamn.one.com', // Ersätt med din one.com-domän
        'https://www.ditt-domännamn.one.com' // Lägg till www-versionen också
    ],
    
    // Timeout-inställningar
    'curl_timeout' => 30,
    'max_execution_time' => 60
];

/**
 * SÄKERHETSINSTRUKTIONER:
 * 
 * 1. API-nyckel:
 *    - Hämta från https://platform.openai.com/api-keys
 *    - Ersätt 'YOUR_OPENAI_API_KEY_HERE' med din riktiga nyckel
 *    - ALDRIG dela din API-nyckel offentligt
 * 
 * 2. Domän-inställningar:
 *    - Ersätt 'ditt-domännamn.one.com' med din riktiga domän
 *    - Lägg till både med och utan www
 *    - Använd HTTPS för produktion
 * 
 * 3. Git-säkerhet:
 *    - Lägg till config.php i .gitignore
 *    - ALDRIG committa config.php med API-nyckel
 *    - Skapa config.php direkt på servern
 * 
 * 4. Produktionssäkerhet:
 *    - Kontrollera att config.php inte är tillgänglig via webbläsare
 *    - Verifiera att .htaccess skyddar känsliga filer
 *    - Testa att API-anrop fungerar
 * 
 * 5. Felsökning:
 *    - Om API-nyckel inte fungerar: Kontrollera i OpenAI dashboard
 *    - Om CORS-fel: Uppdatera allowed_origins
 *    - Om 500-fel: Kontrollera PHP-fel i serverloggar
 */
?>
