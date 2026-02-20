// Stage 1: Forest of Voices - Logic & Pattern Recognition
class ForestOfVoices {
    constructor() {
        this.allQuestions = this.generateQuestions();
        this.currentQueue = [...this.allQuestions.keys()]; // indices [0,1,2,3,4]
        this.currentIndex = 0; // position within currentQueue
        this.wrongIndices = []; // indices of questions answered wrong in this round
        this.selectedAnswer = null;
        this.gameInstance = null;
        this.round = 1;
        
        this.init();
    }

    init() {
        // Initialize or get existing game instance
        if (window.pandoraGame && window.pandoraGame.gameStarted) {
            this.gameInstance = window.pandoraGame;
            // Ensure timer continues running
            if (!this.gameInstance.timerInterval && this.gameInstance.currentOxygen > 0) {
                this.gameInstance.startOxygenTimer();
            }
        } else {
            this.gameInstance = new PandoraGame();
            window.pandoraGame = this.gameInstance;
        }
        
        // Update oxygen display for this stage
        this.gameInstance.updateOxygenDisplay();
        
        // Load first question
        this.loadQuestion();
        
        // Create spores
        this.createSpores();
    }

    createSpores() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createSpore();
            }, i * 300);
        }
        
        setInterval(() => {
            this.createSpore();
        }, 2000);
        
        this.createForestElements();
    }

    createForestElements() {
        const forestContainer = document.getElementById('forestElements');
        if (!forestContainer) return;
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createForestLeaf();
            }, i * 1500);
        }
        
        setInterval(() => {
            this.createForestLeaf();
        }, 3000);
    }

    createForestLeaf() {
        const forestContainer = document.getElementById('forestElements');
        if (!forestContainer) return;
        
        const leaf = document.createElement('div');
        leaf.className = 'forest-leaves';
        leaf.style.left = Math.random() * 100 + '%';
        leaf.style.animationDelay = Math.random() * 2 + 's';
        leaf.style.animationDuration = (10 + Math.random() * 4) + 's';
        
        forestContainer.appendChild(leaf);
        
        setTimeout(() => {
            if (leaf.parentNode) {
                leaf.parentNode.removeChild(leaf);
            }
        }, 14000);
    }

    createSpore() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        const spore = document.createElement('div');
        spore.className = 'spore';
        spore.style.left = Math.random() * 100 + '%';
        spore.style.animationDelay = Math.random() * 2 + 's';
        spore.style.animationDuration = (6 + Math.random() * 4) + 's';
        
        sporesContainer.appendChild(spore);
        
        setTimeout(() => {
            if (spore.parentNode) {
                spore.parentNode.removeChild(spore);
            }
        }, 10000);
    }

    generateQuestions() {
        return [
            {
                type: 'number_pattern',
                question: 'The floating mountains resonate in numeric echoes. What comes next?',
                pattern: '7, 14, 28, 56, ?',
                options: ['84', '98', '112', '120'],
                correct: 2,
            },
            {
                type: 'symbol_sequence',
                question: 'The luminous feathers rotate in order. What comes next?',
                pattern: '▲ ● ■ ▲ ● ■ ▲ ?',
                options: ['●', '■', '▲', '◆'],
                correct: 0,
            },
            {
                type: 'logical_deduction',
                question: 'Three hunters return. A saw more ikran than B. B saw more than C. C saw 1 ikran. What did A see at minimum?',
                pattern: null,
                options: ['1 ikran', '2 ikran', '3 ikran', '4 ikran'],
                correct: 2,
            },
            {
                type: 'shape_progression',
                question: 'The Tree of Souls shows these sacred shapes. What shape completes the pattern?',
                pattern: '△ ▲ ◯ ● ◻ ?',
                options: ['■', '◇', '▽', '◆'],
                correct: 0,
            },
            {
                type: 'symbol_sequence',
                question: 'The sacred rings cycle through elements. What is next?',
                pattern: '🌊 🔥 🌍 🌪 🌊 🔥 🌍 ?',
                options: ['🌪', '🌊', '🔥', '🌍'],
                correct: 0,
            }
        ];
    }

    loadQuestion() {
        // Check if current round is complete
        if (this.currentIndex >= this.currentQueue.length) {
            // Round finished — check if there are wrong answers to retry
            if (this.wrongIndices.length > 0) {
                // Start a new round with only the wrong questions
                this.round++;
                this.currentQueue = [...this.wrongIndices];
                this.wrongIndices = [];
                this.currentIndex = 0;
                
                // Show retry notification
                const container = document.getElementById('questionContainer');
                container.innerHTML = `
                    <div class="question" style="text-align: center;">
                        <h3>⚠️ Retry Required</h3>
                        <div class="question-text" style="margin-bottom: 20px;">
                            You got ${this.currentQueue.length} question${this.currentQueue.length > 1 ? 's' : ''} wrong. 
                            You must answer all correctly to proceed.
                        </div>
                        <div style="font-size: 0.9rem; color: var(--pandora-text-dim); margin-bottom: 20px;">
                            Round ${this.round} — Retrying wrong answers only
                        </div>
                        <button class="submit-answer" onclick="window.forestOfVoices.loadNextRetryQuestion()">Continue</button>
                    </div>
                `;
                return;
            } else {
                // All correct — complete the stage!
                this.completeStage();
                return;
            }
        }

        const questionIdx = this.currentQueue[this.currentIndex];
        const question = this.allQuestions[questionIdx];
        
        // Update progress
        const progressText = this.round > 1 
            ? `Retry Round ${this.round} — Question ${this.currentIndex + 1} of ${this.currentQueue.length}`
            : `Question ${this.currentIndex + 1} of ${this.currentQueue.length}`;
        document.getElementById('questionProgress').textContent = progressText;

        // Build question HTML
        let questionHTML = `
            <div class="question">
                <h3>Question ${questionIdx + 1}</h3>
                <div class="question-text">${question.question}</div>
        `;

        if (question.pattern) {
            questionHTML += `<div class="pattern-display">${question.pattern}</div>`;
        }

        questionHTML += `
                <div class="options">
        `;

        question.options.forEach((option, index) => {
            questionHTML += `
                <div class="option" data-index="${index}">
                    ${option}
                </div>
            `;
        });

        questionHTML += `
                </div>
                <button class="submit-answer" id="submitAnswer" disabled>Submit Answer</button>
                <div class="feedback" id="feedback" style="display: none;"></div>
            </div>
        `;

        document.getElementById('questionContainer').innerHTML = questionHTML;

        // Bind events
        this.bindQuestionEvents();
    }

    loadNextRetryQuestion() {
        this.loadQuestion();
    }

    bindQuestionEvents() {
        const options = document.querySelectorAll('.option');
        const submitBtn = document.getElementById('submitAnswer');

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                options.forEach(opt => opt.classList.remove('selected'));
                e.target.classList.add('selected');
                this.selectedAnswer = parseInt(e.target.dataset.index);
                submitBtn.disabled = false;
            });
        });

        submitBtn.addEventListener('click', () => {
            this.submitAnswer();
        });
    }

    submitAnswer() {
        const questionIdx = this.currentQueue[this.currentIndex];
        const question = this.allQuestions[questionIdx];
        const feedback = document.getElementById('feedback');
        const options = document.querySelectorAll('.option');
        const submitBtn = document.getElementById('submitAnswer');

        // Disable further interaction
        submitBtn.disabled = true;
        options.forEach(opt => opt.style.pointerEvents = 'none');

        // Check answer
        const isCorrect = this.selectedAnswer === question.correct;

        // Visual feedback
        options[question.correct].classList.add('correct');
        if (!isCorrect) {
            options[this.selectedAnswer].classList.add('incorrect');
            // Apply oxygen penalty
            this.gameInstance.applyPenalty();
            // Track this question for retry
            this.wrongIndices.push(questionIdx);
        }

        // Show feedback
        feedback.style.display = 'block';
        feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = `
            <div>${isCorrect ? '✅ Correct!' : '❌ Incorrect — You will retry this question.'}</div>
        `;

        // Auto-advance after delay
        setTimeout(() => {
            this.currentIndex++;
            this.selectedAnswer = null;
            this.loadQuestion();
        }, 2000);
    }

    completeStage() {
        // Hide question container
        document.getElementById('questionContainer').style.display = 'none';
        
        // Show completion
        document.getElementById('stageCompletion').style.display = 'block';
        
        // Mark stage as completed
        this.gameInstance.completeStage(1);
    }
}

// Global function for next stage
function proceedToNextStage() {
    window.location.href = 'stage2.html';
}

// Initialize stage when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.forestOfVoices = new ForestOfVoices();
});