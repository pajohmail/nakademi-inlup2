class MathProfessor {
    constructor() {
        // Använd vår säkra PHP API istället för direkt OpenAI-anrop
        this.apiUrl = 'api.php';
        this.conversationHistory = [];
        this.questionsAsked = 0;
        this.conceptsLearned = 0;
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadProgress();
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.questionsAskedEl = document.getElementById('questionsAsked');
        this.conceptsLearnedEl = document.getElementById('conceptsLearned');
    }

    setupEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                this.sendCategoryMessage(category);
            });
        });

        // Quick action buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.dataset.question;
                this.messageInput.value = question;
                this.sendMessage();
            });
        });
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.messageInput.value = '';
        this.showLoading();

        try {
            const response = await this.getAIResponse(message);
            this.addMessage(response, 'assistant');
            this.questionsAsked++;
            this.updateProgress();
        } catch (error) {
            this.addMessage('Ursäkta, jag kunde inte svara just nu. Försök igen senare.', 'assistant');
            console.error('Error:', error);
        } finally {
            this.hideLoading();
        }
    }

    sendCategoryMessage(category) {
        const categoryMessages = {
            algebra: "Jag vill lära mig mer om algebra. Kan du förklara grunderna?",
            geometri: "Förklara geometri för mig, börja med grunderna!",
            statistik: "Vad är statistik och hur använder man det?",
            procent: "Jag behöver hjälp med procent. Kan du förklara?",
            ekvationer: "Hur löser man ekvationer? Förklara steg för steg!"
        };

        this.messageInput.value = categoryMessages[category];
        this.sendMessage();
    }

    async getAIResponse(message) {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                conversationHistory: this.conversationHistory
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `API Error: ${response.status}`);
        }

        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || 'Okänt fel från servern');
        }

        const aiResponse = data.response;

        // Uppdatera konversationshistorik
        this.conversationHistory.push({ role: 'user', content: message });
        this.conversationHistory.push({ role: 'assistant', content: aiResponse });

        // Begränsa historik till senaste 20 meddelanden
        if (this.conversationHistory.length > 20) {
            this.conversationHistory = this.conversationHistory.slice(-20);
        }

        return aiResponse;
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '👨‍🏫';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        // Formatera meddelandet med kodblock och matematik
        messageContent.innerHTML = this.formatMessage(content);

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessage(content) {
        // Hantera kodblock
        content = content.replace(/```python\n([\s\S]*?)\n```/g, (match, code) => {
            return `<div class="code-block">Python-kod:<br><code>${code}</code></div>`;
        });

        // Hantera matematiska uttryck
        content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        content = content.replace(/\*(.*?)\*/g, '<em>$1</em>');

        // Hantera radbrytningar
        content = content.replace(/\n/g, '<br>');

        return content;
    }

    showLoading() {
        this.loadingOverlay.style.display = 'flex';
    }

    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    updateProgress() {
        this.questionsAskedEl.textContent = this.questionsAsked;
        this.conceptsLearnedEl.textContent = this.conceptsLearned;
        this.saveProgress();
    }

    saveProgress() {
        const progress = {
            questionsAsked: this.questionsAsked,
            conceptsLearned: this.conceptsLearned
        };
        localStorage.setItem('mathProfessorProgress', JSON.stringify(progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('mathProfessorProgress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.questionsAsked = progress.questionsAsked || 0;
            this.conceptsLearned = progress.conceptsLearned || 0;
            this.updateProgress();
        }
    }
}

// Initialisera appen när sidan laddas
document.addEventListener('DOMContentLoaded', () => {
    new MathProfessor();
});

// Visa säkerhetsmeddelande
document.addEventListener('DOMContentLoaded', () => {
    const securityNotice = document.createElement('div');
    securityNotice.innerHTML = `
        <div style="position: fixed; top: 10px; right: 10px; background: #48bb78; color: white; padding: 10px; border-radius: 5px; z-index: 1001;">
            <strong>✅ Säker:</strong> API-nycklar skyddade via PHP backend!
        </div>
    `;
    document.body.appendChild(securityNotice);
    
    // Ta bort meddelandet efter 5 sekunder
    setTimeout(() => {
        if (securityNotice.parentNode) {
            securityNotice.parentNode.removeChild(securityNotice);
        }
    }, 5000);
});

