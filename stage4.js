// Stage 4: Tree of Souls - Integrated Final Problem
class TreeOfSouls {
    constructor() {
        this.gameInstance = null;
        this.hasAttempted = false;
        this.finalChallenge = this.generateFinalChallenge();
        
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
        
        // Load final challenge
        this.loadFinalChallenge();
        
        // Create spores
        this.createSpores();
    }

    createSpores() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        // Create more intense spores for final stage
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                this.createSpore();
            }, i * 200);
        }
        
        // Continue creating spores more frequently
        setInterval(() => {
            this.createSpore();
        }, 1500);
        
        // Create sacred-specific elements
        this.createSacredElements();
    }

    createSacredElements() {
        const sacredContainer = document.getElementById('sacredElements');
        if (!sacredContainer) return;
        
        // Create sacred orbs
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.createSacredOrb();
            }, i * 1000);
        }
        
        setInterval(() => {
            this.createSacredOrb();
        }, 2500);
    }

    createSacredOrb() {
        const sacredContainer = document.getElementById('sacredElements');
        if (!sacredContainer) return;
        
        const orb = document.createElement('div');
        orb.className = 'sacred-orb';
        orb.style.left = Math.random() * 100 + '%';
        orb.style.top = (60 + Math.random() * 30) + '%';
        orb.style.animationDelay = Math.random() * 3 + 's';
        
        sacredContainer.appendChild(orb);
        
        setTimeout(() => {
            if (orb.parentNode) {
                orb.parentNode.removeChild(orb);
            }
        }, 10000);
    }

    createSpore() {
        const sporesContainer = document.getElementById('spores');
        if (!sporesContainer) return;
        
        const spore = document.createElement('div');
        spore.className = 'spore';
        spore.style.left = Math.random() * 100 + '%';
        spore.style.animationDelay = Math.random() * 2 + 's';
        spore.style.animationDuration = (5 + Math.random() * 3) + 's';
        
        // Make some spores more prominent for final stage
        if (Math.random() < 0.3) {
            spore.style.width = '6px';
            spore.style.height = '6px';
            spore.style.boxShadow = '0 0 15px var(--pandora-glow)';
        }
        
        sporesContainer.appendChild(spore);
        
        // Remove spore after animation
        setTimeout(() => {
            if (spore.parentNode) {
                spore.parentNode.removeChild(spore);
            }
        }, 8000);
    }

    generateFinalChallenge() {
        return {
            title: 'The Sacred Network Protocol',
            description: `Eywa's neural network has been corrupted by human interference. You must implement a solution that combines all your skills:

1. **Logic & Pattern Recognition**: Decode the network's connection pattern
2. **Debugging**: Fix the corrupted data transmission function  
3. **Algorithm Design**: Optimize the network healing process

The Tree of Souls connects all life on Pandora through a complex network. Each node represents a life form, and connections represent neural pathways. Your task is to implement a function that can:

- Detect corrupted nodes (nodes with invalid connection patterns)
- Repair the network by finding the optimal healing path
- Restore the network's integrity using the minimum energy cost

This is a graph traversal and optimization problem that requires understanding of network algorithms, debugging skills, and logical thinking.`,

            corruptedNetwork: {
                nodes: ['TreeOfSouls', 'Ikran', 'Banshee', 'Toruk', 'Woodsprite', 'Direhorse'],
                connections: [
                    ['TreeOfSouls', 'Ikran', 5],
                    ['TreeOfSouls', 'Woodsprite', 2],
                    ['Ikran', 'Banshee', 3],
                    ['Banshee', 'Toruk', 8],
                    ['Woodsprite', 'Direhorse', 4],
                    ['Direhorse', 'Toruk', 6],
                    ['Ikran', 'Direhorse', 7]
                ],
                corruptedNodes: ['Banshee', 'Toruk'],
                startNode: 'TreeOfSouls'
            },

            buggyCode: `function healNetwork(nodes, connections, corrupted, start) {
    // Build adjacency list
    const graph = new Map();
    for (let node of nodes) graph.set(node, [])

    for (let [from, to, cost] of connections) 
        graph.get(from).push([to, cost]);
        graph.get(to).push([from, cost]); /
    }

    // Dijkstra
    const dist = new Map()
    for (let node of nodes) dist.set(node, Infinity);
    dist.set(start, 0)

    const pq = [[0, start]]; // [cost, node]

    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [currentCost, node] = pq.shift();

        if (currentCost > dist.get(node)) continue;

        for (let [next, edgeCost] of graph.get(node)) {
            const newCost = currentCost + edgeCost;
            if (newCost < dist.get(next)) {
                dist.set(next, newCost);
                pq.push([newCost, next])
            }
        }
    

    // Sum minimum costs to corrupted nodes
    let totalCost = 0;
    for (let c of corrupted) {
        if (dist.get(c) === Infinity) return -1;
        totalCost += dist.get(c);
    

    return totalCost;
}`,

            expectedAnswer: 20, // Sum of shortest paths: TreeOfSouls->Ikran->Banshee (8) + TreeOfSouls->Woodsprite->Direhorse->Toruk (12) = 20
            
            correctApproach: `The solution requires:
1. Build adjacency graph from connections
2. Use Dijkstra's algorithm or BFS to find shortest paths to all corrupted nodes
3. Sum the minimum costs to reach each corrupted node from start
4. Handle the case where some corrupted nodes might not be reachable`,

            testCases: [
                {
                    nodes: ['A', 'B', 'C'],
                    connections: [['A', 'B', 2], ['B', 'C', 3]],
                    corrupted: ['C'],
                    start: 'A',
                    expected: 5,
                    description: 'Simple linear network'
                },
                {
                    nodes: ['X', 'Y', 'Z'],
                    connections: [['X', 'Y', 1], ['X', 'Z', 4], ['Y', 'Z', 2]],
                    corrupted: ['Z'],
                    start: 'X',
                    expected: 3,
                    description: 'Choose optimal path'
                }
            ],

            hints: [
                'This is a shortest path problem - consider Dijkstra\'s algorithm',
                'You need to find the minimum cost to reach each corrupted node',
                'Build an adjacency list/map from the connections array',
                'The buggy code has issues with: duplicate visits, cost calculation, and reachability checking',
                'For the main test case, optimal paths are: TreeOfSouls->Ikran->Banshee (8) and TreeOfSouls->Woodsprite->Direhorse->Toruk (12), total cost = 20'
            ]
        };
    }

    loadFinalChallenge() {
        const container = document.getElementById('finalChallengeContainer');
        const challenge = this.finalChallenge;
        
        // Build challenge HTML
        const challengeHTML = `
            <div class="final-challenge">
                <h3>${challenge.title}</h3>
                <div class="challenge-description">${challenge.description}</div>
                
                <div class="network-visualization">
                    <h4>🌐 Corrupted Network State:</h4>
                    <div class="network-info">
                        <div class="network-nodes">
                            <strong>Nodes:</strong> ${challenge.corruptedNetwork.nodes.join(', ')}
                        </div>
                        <div class="network-connections">
                            <strong>Connections (from, to, cost):</strong>
                            <ul>
                                ${challenge.corruptedNetwork.connections.map(conn => 
                                    `<li>${conn[0]} → ${conn[1]} (cost: ${conn[2]})</li>`
                                ).join('')}
                            </ul>
                        </div>
                        <div class="corrupted-nodes">
                            <strong>🔴 Corrupted Nodes:</strong> ${challenge.corruptedNetwork.corruptedNodes.join(', ')}
                        </div>
                        <div class="start-node">
                            <strong>🌳 Start Node:</strong> ${challenge.corruptedNetwork.startNode}
                        </div>
                    </div>
                </div>

                <div class="buggy-code-section">
                    <h4>🐛 Corrupted Healing Function:</h4>
                    <div class="code-display">
                        <div class="line-numbers">
                            ${challenge.buggyCode.split('\n').map((_, i) => i + 1).join('\n')}
                        </div>
                        <div class="code-content">
                            <pre><code>${this.escapeHtml(challenge.buggyCode)}</code></pre>
                        </div>
                    </div>
                </div>

                <div class="solution-section">
                    <h4>🔧 Your Complete Solution:</h4>
                    <p>Fix the bugs and implement the optimal network healing algorithm:</p>
                    <textarea class="code-input" id="finalCodeInput" placeholder="function healNetwork(nodes, connections, corrupted, start) {
    // Your complete solution here
    // Must handle: graph building, shortest paths, cost optimization
    
}">${challenge.buggyCode}</textarea>
                    
                    <div class="final-warning">
                        <p>⚠️ <strong>WARNING:</strong> You have only ONE attempt. Make sure your solution is complete and tested.</p>
                    </div>
                    
                    <button class="submit-answer final-submit" id="submitFinalSolution">🌳 Submit to Tree of Souls</button>
                </div>

                <div class="test-results" id="testResults" style="display: none;"></div>
                <div class="feedback" id="feedback" style="display: none;"></div>
                
                <div class="hints-section">
                    <h4>💡 Final Hints:</h4>
                    <ul>
                        ${challenge.hints.map(hint => `<li>${hint}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        container.innerHTML = challengeHTML;

        // Bind events
        this.bindFinalChallengeEvents();
    }

    bindFinalChallengeEvents() {
        const submitBtn = document.getElementById('submitFinalSolution');
        const codeInput = document.getElementById('finalCodeInput');

        submitBtn.addEventListener('click', () => {
            if (this.hasAttempted) {
                this.showFeedback('You have already made your attempt. The Tree of Souls has judged.', false);
                return;
            }
            
            // Confirmation dialog
            if (confirm('This is your final attempt. Are you sure you want to submit to the Tree of Souls?')) {
                this.testFinalSolution();
            }
        });

        // Allow Ctrl+Enter to submit (with confirmation)
        codeInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter' && !this.hasAttempted) {
                if (confirm('Submit your final solution? (Ctrl+Enter)')) {
                    this.testFinalSolution();
                }
            }
        });
    }

    testFinalSolution() {
        const codeInput = document.getElementById('finalCodeInput');
        const userCode = codeInput.value.trim();
        
        if (!userCode) {
            this.showFeedback('The Tree of Souls requires your complete solution.', false);
            return;
        }

        this.hasAttempted = true;
        
        // Disable further interaction
        document.getElementById('submitFinalSolution').disabled = true;
        codeInput.disabled = true;
        
        // Test the user's solution
        const results = this.runFinalTests(userCode);
        
        // Display test results
        this.displayFinalTestResults(results);
        
        // Check if solution is correct
        const mainTestPassed = results.mainTest && results.mainTest.passed;
        const allTestsPassed = results.allTests.every(test => test.passed);
        
        if (mainTestPassed && allTestsPassed) {
            this.showFeedback('🌟 The Tree of Souls accepts your offering. Eywa recognizes your mastery over logic, debugging, and algorithms. You are truly chosen.', true);
            
            // Complete final stage
            setTimeout(() => {
                this.completeStage();
            }, 3000);
        } else {
            this.showFeedback('💀 The Tree of Souls rejects your solution. Your understanding is incomplete. Pandora claims another soul.', false);
            this.gameInstance.applyPenalty();
            
            // End game - failed final challenge
            setTimeout(() => {
                this.gameInstance.gameOver('elimination');
            }, 2000);
        }
    }

    runFinalTests(userCode) {
        const results = {
            mainTest: null,
            allTests: []
        };
        
        try {
            // Extract function from user code
            const func = new Function('return ' + userCode)();
            
            // Test main challenge
            try {
                const challenge = this.finalChallenge.corruptedNetwork;
                const result = func(
                    challenge.nodes, 
                    challenge.connections, 
                    challenge.corruptedNodes, 
                    challenge.startNode
                );
                
                results.mainTest = {
                    input: 'Pandora Network',
                    expected: this.finalChallenge.expectedAnswer,
                    actual: result,
                    passed: result === this.finalChallenge.expectedAnswer
                };
            } catch (error) {
                results.mainTest = {
                    input: 'Pandora Network',
                    expected: this.finalChallenge.expectedAnswer,
                    actual: `Error: ${error.message}`,
                    passed: false
                };
            }
            
            // Test additional cases
            for (const testCase of this.finalChallenge.testCases) {
                try {
                    const result = func(
                        testCase.nodes,
                        testCase.connections,
                        testCase.corrupted,
                        testCase.start
                    );
                    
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
                input: 'Pandora Network',
                expected: this.finalChallenge.expectedAnswer,
                actual: `Compilation Error: ${error.message}`,
                passed: false
            };
        }
        
        return results;
    }

    displayFinalTestResults(results) {
        const testResults = document.getElementById('testResults');
        
        let html = '<h4>🌳 Tree of Souls Judgment:</h4>';
        
        // Main test
        if (results.mainTest) {
            const statusClass = results.mainTest.passed ? 'passed' : 'failed';
            const statusIcon = results.mainTest.passed ? '✅' : '❌';
            
            html += `
                <div class="test-case ${statusClass}">
                    ${statusIcon} <strong>Sacred Network Test:</strong> ${results.mainTest.input} 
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

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    completeStage() {
        // Hide challenge container
        document.getElementById('finalChallengeContainer').style.display = 'none';
        
        // Mark stage as completed — this triggers gameOver('victory') 
        // in game.js which handles prefilled form URL and redirect
        this.gameInstance.completeStage(4);
    }
}

// Global function for completing trial
function completeTrial() {
    const game = window.pandoraGame;
    if (game) {
        game.gameStarted = false;
        if (game.timerInterval) clearInterval(game.timerInterval);
        const remainingTime = game.formatTime ? game.formatTime(game.currentOxygen) : '—';
        let rank = '🥇 Chosen by Eywa';
        if (game.totalMistakes > 0 && game.totalMistakes <= 3) rank = '🥈 Guardian of Pandora';
        else if (game.totalMistakes > 3) rank = '🥉 Neural Master';
        const victoryData = {
            rank,
            remainingOxygen: remainingTime,
            totalMistakes: game.totalMistakes != null ? game.totalMistakes : 0
        };
        localStorage.setItem('victoryData', JSON.stringify(victoryData));
        localStorage.removeItem('pandoraGameState');
    }
    window.location.href = 'victory.html';
}

// Initialize stage when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.treeOfSouls = new TreeOfSouls();
});