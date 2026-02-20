// Stage 3: Ikran Bonding - Greedy/Decision-Based Coding
class IkranBonding {
    constructor() {
        this.gameInstance = null;
        this.attempts = 0;
        this.maxAttempts = null; // Unlimited initially
        this.challenge = this.generateChallenge();
        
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
        
        // Load challenge
        this.loadChallenge();
        
        // Create spores
        this.createSpores();
    }

    createSpores() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        // Create floating spores
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createSpore();
            }, i * 300);
        }
        
        // Continue creating spores
        setInterval(() => {
            this.createSpore();
        }, 2000);
        
        // Create mountain-specific elements
        this.createMountainElements();
    }

    createMountainElements() {
        const mountainContainer = document.getElementById('mountainElements');
        if (!mountainContainer) return;
        
        // Create mountain mist
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createMountainMist();
            }, i * 4000);
        }
        
        setInterval(() => {
            this.createMountainMist();
        }, 8000);
    }

    createMountainMist() {
        const mountainContainer = document.getElementById('mountainElements');
        if (!mountainContainer) return;
        
        const mist = document.createElement('div');
        mist.className = 'mountain-mist';
        mist.style.top = (20 + Math.random() * 60) + '%';
        mist.style.animationDelay = Math.random() * 3 + 's';
        
        mountainContainer.appendChild(mist);
        
        setTimeout(() => {
            if (mist.parentNode) {
                mist.parentNode.removeChild(mist);
            }
        }, 20000);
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
        
        // Remove spore after animation
        setTimeout(() => {
            if (spore.parentNode) {
                spore.parentNode.removeChild(spore);
            }
        }, 10000);
    }

    generateChallenge() {
        return {
            title: 'Floating Mountain Path Optimization',
            description: `You must guide your ikran through the floating mountains of Pandora. Each mountain has different wind currents that provide energy boosts, but you can only visit each mountain once. Your goal is to collect the maximum possible energy while following the path constraints.

The mountains are arranged in a grid, and you can only move right or down from your current position. Each mountain has an energy value, and you want to find the path from the top-left to the bottom-right that maximizes your total energy collection.`,
            
            gridSize: 4,
            energyGrid: [
                [1, 3, 1, 5],
                [2, 1, 4, 2],
                [3, 2, 1, 3],
                [1, 4, 2, 1]
            ],
            
            expectedAnswer: 16, // Optimal path using DP gives maximum sum of 16
            optimalPath: [[0,0], [0,1], [1,2], [1,3], [2,3], [3,3]],
            
            hints: [
                'This is a classic dynamic programming problem',
                'At each cell, the maximum energy is the cell value plus the maximum of coming from top or left',
                'Work backwards from bottom-right or forwards from top-left',
                'The optimal path for this grid should give you 16 energy points'
            ],
            
            testCases: [
                {
                    grid: [[1, 2], [3, 4]],
                    expected: 8,
                    description: '2x2 grid test'
                },
                {
                    grid: [[1, 3, 1], [1, 5, 1], [4, 2, 1]],
                    expected: 12,
                    description: '3x3 grid test'
                }
            ]
        };
    }

    loadChallenge() {
        const container = document.getElementById('challengeContainer');
        const challenge = this.challenge;
        
        // Update attempts display
        this.updateAttemptsDisplay();

        // Build challenge HTML
        const challengeHTML = `
            <div class="challenge">
                <h3>${challenge.title}</h3>
                <div class="challenge-description">${challenge.description}</div>
                
                <div class="grid-visualization">
                    <h4>🏔️ Mountain Energy Grid:</h4>
                    <div class="energy-grid">
                        ${this.renderEnergyGrid(challenge.energyGrid)}
                    </div>
                    <div class="grid-legend">
                        <p>📍 Start at top-left, reach bottom-right</p>
                        <p>➡️ Can only move right or down</p>
                        <p>⚡ Numbers represent energy values</p>
                    </div>
                </div>

                <div class="solution-section">
                    <h4>🧠 Your Algorithm:</h4>
                    <p>Implement a function that returns the maximum energy collectible:</p>
                    <textarea class="code-input" id="codeInput" placeholder="function maxPathSum(grid) {
    // Your greedy/dynamic programming solution here
    // Return the maximum energy sum possible
    
}">function maxPathSum(grid) {
    if (!grid || grid.length === 0); return 0;

    const rows = grid.length;
    const cols = grid[0].length;

    // Create DP array
    const dp = Array.from({ length: rows }, () =>
        Array(cols).fill(0)
    );

    dp[0][0] = grid[0][0]

    // First row
    for (let j = 1; j < cols; j++) {
        dp[0][j] = dp[0][j - 1] + grid[0][j];
    }

    // First column
    for (let i = 1; i < rows; i++) {
        dp[i][0] = dp[i - 1][0] + grid[i][0]
    }

    // Fill the rest
    for (let i = 1; i < rows; i++)/ {
        for (let j = 1; j < cols; j++); {
            dp[i][j] = grid[i][j] + Math.max(
                dp[i - 1][j],
                dp[i][j - 1]
            );
        
    }

    return dp[rows - 1][cols - 1];
</textarea>
                    <button class="submit-answer" id="submitSolution">Submit Solution</button>
                </div>

                <div class="test-results" id="testResults" style="display: none;"></div>
                <div class="feedback" id="feedback" style="display: none;"></div>
                
                <div class="hints-section">
                    <h4>💡 Hints:</h4>
                    <ul>
                        ${challenge.hints.map(hint => `<li>${hint}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        container.innerHTML = challengeHTML;

        // Bind events
        this.bindChallengeEvents();
    }

    renderEnergyGrid(grid) {
        let html = '<table class="grid-table">';
        
        for (let i = 0; i < grid.length; i++) {
            html += '<tr>';
            for (let j = 0; j < grid[i].length; j++) {
                const isStart = i === 0 && j === 0;
                const isEnd = i === grid.length - 1 && j === grid[i].length - 1;
                let cellClass = 'grid-cell';
                
                if (isStart) cellClass += ' start-cell';
                if (isEnd) cellClass += ' end-cell';
                
                html += `<td class="${cellClass}">${grid[i][j]}</td>`;
            }
            html += '</tr>';
        }
        
        html += '</table>';
        return html;
    }

    bindChallengeEvents() {
        const submitBtn = document.getElementById('submitSolution');
        const codeInput = document.getElementById('codeInput');

        submitBtn.addEventListener('click', () => {
            this.testSolution();
        });

        // Allow Ctrl+Enter to submit
        codeInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.testSolution();
            }
        });
    }

    testSolution() {
        const codeInput = document.getElementById('codeInput');
        const userCode = codeInput.value.trim();
        
        if (!userCode) {
            this.showFeedback('Please enter your solution code.', false);
            return;
        }

        this.attempts++;
        
        // Test the user's solution
        const results = this.runTests(userCode);
        
        // Display test results
        this.displayTestResults(results);
        
        // Check if solution is correct
        const mainTestPassed = results.mainTest && results.mainTest.passed;
        const allTestsPassed = results.allTests.every(test => test.passed);
        
        if (mainTestPassed && allTestsPassed) {
            this.showFeedback('🎉 Perfect! Your ikran trusts your optimal path-finding abilities.', true);
            
            // Complete stage
            setTimeout(() => {
                this.completeStage();
            }, 2000);
        } else {
            this.showFeedback('❌ Your path is not optimal. The ikran senses hesitation in your decisions.', false);
            this.gameInstance.applyPenalty();
            
            // Increase difficulty after multiple attempts
            this.increaseDifficulty();
        }
        
        this.updateAttemptsDisplay();
    }

    runTests(userCode) {
        const results = {
            mainTest: null,
            allTests: []
        };
        
        try {
            // Extract function from user code
            const func = new Function('return ' + userCode)();
            
            // Test main challenge
            try {
                const result = func(this.challenge.energyGrid);
                results.mainTest = {
                    input: 'Main 4x4 Grid',
                    expected: this.challenge.expectedAnswer,
                    actual: result,
                    passed: result === this.challenge.expectedAnswer
                };
            } catch (error) {
                results.mainTest = {
                    input: 'Main 4x4 Grid',
                    expected: this.challenge.expectedAnswer,
                    actual: `Error: ${error.message}`,
                    passed: false
                };
            }
            
            // Test additional cases
            for (const testCase of this.challenge.testCases) {
                try {
                    const result = func(testCase.grid);
                    results.allTests.push({
                        input: testCase.description,
                        expected: testCase.expected,
                        actual: result,
                        passed: result === testCase.expected
                    });
                } catch (error) {
                    results.allTests.push({
                        input: testCase.description,
                        expected: testCase.expected,
                        actual: `Error: ${error.message}`,
                        passed: false
                    });
                }
            }
            
        } catch (error) {
            // Code compilation error
            results.mainTest = {
                input: 'Main 4x4 Grid',
                expected: this.challenge.expectedAnswer,
                actual: `Compilation Error: ${error.message}`,
                passed: false
            };
        }
        
        return results;
    }

    displayTestResults(results) {
        const testResults = document.getElementById('testResults');
        
        let html = '<h4>🧪 Test Results:</h4>';
        
        // Main test
        if (results.mainTest) {
            const statusClass = results.mainTest.passed ? 'passed' : 'failed';
            const statusIcon = results.mainTest.passed ? '✅' : '❌';
            
            html += `
                <div class="test-case ${statusClass}">
                    ${statusIcon} <strong>Main Challenge:</strong> ${results.mainTest.input} 
                    | Expected: ${results.mainTest.expected} 
                    | Got: ${results.mainTest.actual}
                </div>
            `;
        }
        
        // Additional tests
        results.allTests.forEach((result, index) => {
            const statusClass = result.passed ? 'passed' : 'failed';
            const statusIcon = result.passed ? '✅' : '❌';
            
            html += `
                <div class="test-case ${statusClass}">
                    ${statusIcon} ${result.input}: Expected: ${result.expected} | Got: ${result.actual}
                </div>
            `;
        });
        
        testResults.innerHTML = html;
        testResults.style.display = 'block';
    }

    showFeedback(message, isSuccess) {
        const feedback = document.getElementById('feedback');
        feedback.innerHTML = message;
        feedback.className = `feedback ${isSuccess ? 'correct' : 'incorrect'}`;
        feedback.style.display = 'block';
    }

    increaseDifficulty() {
        // After 3 attempts, make constraints tighter (this is optional advanced feature)
        if (this.attempts >= 3 && !this.maxAttempts) {
            this.maxAttempts = this.attempts + 2; // Give 2 more attempts
            this.showFeedback('⚠️ The ikran grows impatient. Limited attempts remaining.', false);
        }
    }

    updateAttemptsDisplay() {
        const attemptsElement = document.getElementById('attemptsRemaining');
        if (this.maxAttempts) {
            const remaining = this.maxAttempts - this.attempts;
            attemptsElement.textContent = `Attempts: ${remaining} remaining`;
            if (remaining <= 0) {
                // Could implement failure condition here
            }
        } else {
            attemptsElement.textContent = `Attempts: ${this.attempts} made`;
        }
    }

    completeStage() {
        // Hide challenge container
        document.getElementById('challengeContainer').style.display = 'none';
        
        // Show completion
        document.getElementById('stageCompletion').style.display = 'block';
        
        // Mark stage as completed
        this.gameInstance.completeStage(3);
    }
}

// Global function for next stage
function proceedToNextStage() {
    window.location.href = 'stage4.html';
}

// Initialize stage when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.ikranBonding = new IkranBonding();
});