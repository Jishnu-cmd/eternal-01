// Avatar: Life on Pandora - Eywa's Trial

// Disable browser back button
history.pushState(null, null, location.href);
window.addEventListener('popstate', function () {
    history.pushState(null, null, location.href);
});

// Global Game State
class PandoraGame {
    constructor() {
        console.log('PandoraGame constructor called');
        this.totalOxygenTime = 2700; // 45 minutes in seconds
        this.currentOxygen = this.totalOxygenTime;
        this.gameStarted = false;
        this.currentStage = 0;
        this.completedStages = [];
        this.totalMistakes = 0;
        this.stageStartTime = null;
        this.timerInterval = null;
        
        this.init();
        console.log('PandoraGame constructor finished');
    }

    init() {
        this.loadGameState(); // Load first to get correct state
        this.createSpores();
        this.bindEvents();
        this.updateOxygenDisplay();
        this.updateStageStatus();
        
        // Disable context menu
        document.addEventListener('contextmenu', e => e.preventDefault());
        
        // Prevent refresh abuse
        window.addEventListener('beforeunload', (e) => {
            if (this.gameStarted && this.currentOxygen > 0) {
                this.saveGameState();
            }
        });
    }

    createSpores() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return; // Guard against missing element
        
        // Create floating spores
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createSpore();
            }, i * 400);
        }
        
        // Continue creating spores
        setInterval(() => {
            this.createSpore();
        }, 2000);
        
        // Create additional ambient particles for main page
        this.createAmbientParticles();
    }

    createAmbientParticles() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        // Create larger ambient particles
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.createAmbientParticle();
            }, i * 800);
        }
        
        setInterval(() => {
            this.createAmbientParticle();
        }, 4000);
    }

    createAmbientParticle() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        const particle = document.createElement('div');
        particle.className = 'spore';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (8 + Math.random() * 6) + 's';
        
        // Make some particles larger and more prominent
        if (Math.random() < 0.3) {
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.boxShadow = '0 0 15px var(--pandora-glow)';
        }
        
        sporesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 14000);
    }

    createSpore() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return; // Guard against missing element
        
        const spore = document.createElement('div');
        spore.className = 'spore';
        spore.style.left = Math.random() * 100 + '%';
        spore.style.animationDelay = Math.random() * 2 + 's';
        spore.style.animationDuration = (6 + Math.random() * 4) + 's';
        
        sporesContainer.appendChild(spore);
        
        // Remove spore after animation
        setTimeout(() => {
            if (spore.parentNode) {
                spore.parentNode.removeChild(spore);
            }
        }, 10000);
    }

    bindEvents() {
        const startBtn = document.getElementById('startTrial');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.startTrial();
            });
        }
    }

    startTrial() {
        console.log('startTrial called, gameStarted:', this.gameStarted);
        
        // Reset game state completely for a fresh start
        this.gameStarted = false;
        this.currentStage = 0;
        this.completedStages = [];
        this.totalMistakes = 0;
        this.currentOxygen = this.totalOxygenTime;
        
        // Clear any existing timer
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        // Clear localStorage to ensure fresh start
        localStorage.removeItem('pandoraGameState');
        
        console.log('Game state reset, starting fresh...');
        
        this.gameStarted = true;
        this.currentStage = 1;
        this.stageStartTime = Date.now();
        
        // Show oxygen display
        const oxygenDisplay = document.getElementById('oxygenDisplay');
        console.log('Oxygen display element:', oxygenDisplay);
        if (oxygenDisplay) {
            oxygenDisplay.style.display = 'block';
        }
        
        // Start oxygen timer
        console.log('Starting oxygen timer...');
        this.startOxygenTimer();
        
        // Update UI
        console.log('Updating stage status...');
        this.updateStageStatus();
        
        // Save state before navigation
        console.log('Saving game state...');
        this.saveGameState();
        
        // Enter first stage
        console.log('Entering stage 1...');
        this.enterStage(1);
    }

    startOxygenTimer() {
        this.timerInterval = setInterval(() => {
            this.currentOxygen--;
            this.updateOxygenDisplay();
            
            if (this.currentOxygen <= 0) {
                this.gameOver('elimination');
            }
        }, 1000);
    }

    updateOxygenDisplay() {
        const timer = document.getElementById('oxygenTimer');
        const bar = document.getElementById('oxygenBar');
        
        if (!timer || !bar) return; // Guard against missing elements
        
        const minutes = Math.floor(this.currentOxygen / 60);
        const seconds = this.currentOxygen % 60;
        timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const percentage = (this.currentOxygen / this.totalOxygenTime) * 100;
        bar.style.width = percentage + '%';
        
        // Color transitions
        bar.className = 'oxygen-bar';
        if (percentage <= 20) {
            bar.classList.add('danger');
        } else if (percentage <= 40) {
            bar.classList.add('warning');
        }
    }

    applyPenalty() {
        this.currentOxygen = Math.max(0, this.currentOxygen - 30);
        this.totalMistakes++;
        
        // Visual feedback
        document.body.classList.add('glow-error');
        setTimeout(() => {
            document.body.classList.remove('glow-error');
        }, 500);
        
        this.updateOxygenDisplay();
        
        if (this.currentOxygen <= 0) {
            this.gameOver('elimination');
        }
    }

    enterStage(stageNumber) {
        console.log('enterStage called with:', stageNumber);
        console.log('completedStages:', this.completedStages);
        
        // For stages other than 1, check if previous stage is completed
        if (stageNumber > 1 && !this.completedStages.includes(stageNumber - 1)) {
            console.log('Stage blocked - previous stage not completed');
            return;
        }
        
        this.stageStartTime = Date.now();
        this.saveGameState(); // Save before navigation
        
        console.log('Navigating to stage', stageNumber);
        
        // Navigate to stage
        switch (stageNumber) {
            case 1:
                console.log('Redirecting to stage1.html');
                window.location.href = 'stage1.html';
                break;
            case 2:
                console.log('Redirecting to stage2.html');
                window.location.href = 'stage2.html';
                break;
            case 3:
                console.log('Redirecting to stage3.html');
                window.location.href = 'stage3.html';
                break;
            case 4:
                console.log('Redirecting to stage4.html');
                window.location.href = 'stage4.html';
                break;
        }
    }

    completeStage(stageNumber) {
        if (!this.completedStages.includes(stageNumber)) {
            this.completedStages.push(stageNumber);
        }
        
        this.currentStage = Math.max(this.currentStage, stageNumber + 1);
        
        // Visual feedback
        document.body.classList.add('glow-success');
        setTimeout(() => {
            document.body.classList.remove('glow-success');
        }, 500);
        
        this.updateStageStatus();
        this.saveGameState();
        
        // Check if all stages completed
        if (this.completedStages.length === 4) {
            this.gameOver('victory');
        }
    }

    updateStageStatus() {
        // No longer needed since we removed stage cards from index page
        // This method is kept for compatibility but does nothing
    }

    gameOver(reason) {
        this.gameStarted = false;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        if (reason === 'elimination') {
            // Calculate time used
            const timeUsed = this.formatTime(this.totalOxygenTime - this.currentOxygen);
            const formUrl = `https://docs.google.com/forms/d/e/1FAIpQLScnVXttE0epgRP2XiyCq8ElWE5l1JTv9EKGxoEInLYOsZVzKQ/viewform?usp=pp_url&entry.2039261618=${encodeURIComponent(timeUsed)}`;
            
            // Save elimination data for the elimination page
            const eliminationData = {
                stagesCompleted: this.completedStages.length,
                totalMistakes: this.totalMistakes,
                timeSurvived: timeUsed,
                formUrl: formUrl
            };
            localStorage.setItem('eliminationData', JSON.stringify(eliminationData));
            
            // Clear game state
            localStorage.removeItem('pandoraGameState');
            
            // Redirect to elimination page
            window.location.href = 'eliminated.html';
            return;
        }
        
        if (reason === 'victory') {
            const remainingTime = this.formatTime(this.currentOxygen);
            const timeUsed = this.formatTime(this.totalOxygenTime - this.currentOxygen);
            const formUrl = `https://docs.google.com/forms/d/e/1FAIpQLSe6AxbD6j45K_Bw_xGMXLG5fFGZCs0kjKSzD3RtVaEBF4l5eA/viewform?usp=pp_url&entry.2039261618=${encodeURIComponent(timeUsed)}`;
            
            let rank = '🥇 Chosen by Eywa';
            if (this.totalMistakes > 0 && this.totalMistakes <= 3) rank = '🥈 Guardian of Pandora';
            else if (this.totalMistakes > 3) rank = '🥉 Neural Master';
            const victoryData = {
                rank,
                remainingOxygen: remainingTime,
                totalMistakes: this.totalMistakes,
                formUrl: formUrl
            };
            localStorage.setItem('victoryData', JSON.stringify(victoryData));
            localStorage.removeItem('pandoraGameState');
            window.location.href = 'victory.html';
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    saveGameState() {
        const state = {
            currentOxygen: this.currentOxygen,
            gameStarted: this.gameStarted,
            currentStage: this.currentStage,
            completedStages: this.completedStages,
            totalMistakes: this.totalMistakes,
            stageStartTime: this.stageStartTime
        };
        localStorage.setItem('pandoraGameState', JSON.stringify(state));
    }

    loadGameState() {
        const saved = localStorage.getItem('pandoraGameState');
        if (saved) {
            const state = JSON.parse(saved);
            this.currentOxygen = state.currentOxygen || this.totalOxygenTime;
            this.gameStarted = state.gameStarted || false;
            this.currentStage = state.currentStage || 0;
            this.completedStages = state.completedStages || [];
            this.totalMistakes = state.totalMistakes || 0;
            this.stageStartTime = state.stageStartTime;
            
            if (this.gameStarted && this.currentOxygen > 0) {
                this.startOxygenTimer();
            }
        }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing PandoraGame');
    window.pandoraGame = new PandoraGame();
    console.log('PandoraGame initialized:', window.pandoraGame);
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PandoraGame;
}