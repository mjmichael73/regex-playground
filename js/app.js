// Main application logic

class RegexPlayground {
    constructor() {
        this.selectedEngines = new Set(['javascript', 'python']);
        this.initializeElements();
        this.attachEventListeners();
        this.runTest();
    }

    initializeElements() {
        this.patternInput = document.getElementById('patternInput');
        this.flagsInput = document.getElementById('flagsInput');
        this.testInput = document.getElementById('testInput');
        this.resultsContainer = document.getElementById('resultsContainer');
        this.patternInfo = document.getElementById('patternInfo');
        
        this.testBtn = document.getElementById('testBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.loadSampleBtn = document.getElementById('loadSampleBtn');
        this.toggleComparison = document.getElementById('toggleComparison');
        this.comparisonTable = document.getElementById('comparisonTable');

        this.engineCheckboxes = document.querySelectorAll('.engine-checkbox input');
        this.refTabs = document.querySelectorAll('.ref-tab');
        this.refPanels = document.querySelectorAll('.ref-panel');
    }

    attachEventListeners() {
        // Main actions
        this.testBtn.addEventListener('click', () => this.runTest());
        this.clearBtn.addEventListener('click', () => this.clear());
        this.loadSampleBtn.addEventListener('click', () => this.loadSample());
        
        // Engine selection
        this.engineCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.selectedEngines.add(e.target.value);
                } else {
                    this.selectedEngines.delete(e.target.value);
                }
            });
        });

        // Pattern input changes
        this.patternInput.addEventListener('input', () => this.updatePatternInfo());
        this.flagsInput.addEventListener('input', () => this.updatePatternInfo());

        // Flag hints
        document.querySelectorAll('.flag-hint').forEach(hint => {
            hint.addEventListener('click', () => {
                const flag = hint.dataset.flag;
                const currentFlags = this.flagsInput.value;
                if (currentFlags.includes(flag)) {
                    this.flagsInput.value = currentFlags.replace(flag, '');
                } else {
                    this.flagsInput.value = currentFlags + flag;
                }
            });
        });

        // Reference tabs
        this.refTabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchRefTab(tab.dataset.tab));
        });

        // Pattern cards
        document.querySelectorAll('.pattern-card').forEach(card => {
            card.addEventListener('click', () => {
                this.patternInput.value = card.dataset.pattern;
                this.testInput.value = card.dataset.test;
                this.flagsInput.value = 'g';
                this.runTest();
                this.scrollToResults();
            });
        });

        // Example buttons
        document.querySelectorAll('.try-example').forEach(btn => {
            btn.addEventListener('click', () => {
                this.patternInput.value = btn.dataset.pattern;
                this.testInput.value = btn.dataset.test;
                this.flagsInput.value = btn.dataset.flags || 'g';
                this.runTest();
                this.scrollToResults();
            });
        });

        // Comparison toggle
        this.toggleComparison.addEventListener('click', () => {
            const isHidden = this.comparisonTable.style.display === 'none';
            this.comparisonTable.style.display = isHidden ? 'block' : 'none';
            this.toggleComparison.textContent = isHidden ? 'Hide Details' : 'Show Details';
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.runTest();
            }
        });
    }

    runTest() {
        const pattern = this.patternInput.value;
        const flags = this.flagsInput.value;
        const testString = this.testInput.value;

        if (!pattern) {
            this.showError('Please enter a regex pattern');
            return;
        }

        if (this.selectedEngines.size === 0) {
            this.showError('Please select at least one regex engine');
            return;
        }

        this.resultsContainer.innerHTML = '';

        this.selectedEngines.forEach(engineName => {
            const engine = RegexEngines[engineName];
            if (engine) {
                const result = engine.test(pattern, flags, testString);
                this.displayResult(engine, result, testString);
            }
        });

        this.updatePatternInfo();
    }

    displayResult(engine, result, testString) {
        const resultDiv = document.createElement('div');
        resultDiv.className = `engine-result ${result.success ? 'success' : 'error'}`;

        const header = document.createElement('div');
        header.className = 'result-header';
        header.innerHTML = `
            <div class="engine-name">
                <span class="engine-icon">${engine.icon}</span>
                ${engine.name}
            </div>
            <div class="result-status ${result.success ? 'success' : 'error'}">
                ${result.success ? (result.count > 0 ? `${result.count} match${result.count !== 1 ? 'es' : ''}` : 'No matches') : 'Error'}
            </div>
        `;
        resultDiv.appendChild(header);

        if (result.success) {
            const content = document.createElement('div');
            content.className = 'result-content';

            if (result.matches.length > 0) {
                const highlighted = this.highlightMatches(testString, result.matches);
                content.innerHTML = highlighted;

                const matchInfo = document.createElement('div');
                matchInfo.className = 'match-info';
                matchInfo.innerHTML = `
                    <div><span class="match-count">${result.count}</span> match${result.count !== 1 ? 'es' : ''} found</div>
                `;

                // Show capture groups if any
                if (result.matches.length > 0 && result.matches[0].groups.length > 0) {
                    const groupsInfo = document.createElement('div');
                    groupsInfo.className = 'groups-info';
                    groupsInfo.innerHTML = '<strong>Capture Groups:</strong>';
                    
                    result.matches.forEach((match, idx) => {
                        if (match.groups.length > 0) {
                            const groupDiv = document.createElement('div');
                            groupDiv.className = 'group-item';
                            groupDiv.innerHTML = `Match ${idx + 1}: ${match.groups.map((g, i) => 
                                `<span class="group-name">$${i + 1}</span>: "${g || ''}"`
                            ).join(', ')}`;
                            groupsInfo.appendChild(groupDiv);
                        }
                    });

                    matchInfo.appendChild(groupsInfo);
                }

                content.appendChild(matchInfo);
            } else {
                content.textContent = 'No matches found';
            }

            resultDiv.appendChild(content);

            // Show warnings if any
            if (result.warnings && result.warnings.length > 0) {
                const warningDiv = document.createElement('div');
                warningDiv.className = 'warning-message';
                warningDiv.innerHTML = '<strong>⚠️ Warnings:</strong><br>' + 
                    result.warnings.map(w => `• ${w}`).join('<br>');
                resultDiv.appendChild(warningDiv);
            }
        } else {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.innerHTML = `<strong>Error:</strong> ${result.error}`;
            resultDiv.appendChild(errorDiv);
        }

        this.resultsContainer.appendChild(resultDiv);
    }

    highlightMatches(text, matches) {
        if (matches.length === 0) return this.escapeHtml(text);

        // Sort matches by index to process them in order
        const sortedMatches = [...matches].sort((a, b) => a.index - b.index);
        
        let result = '';
        let lastIndex = 0;

        sortedMatches.forEach(match => {
            // Add text before match
            result += this.escapeHtml(text.substring(lastIndex, match.index));
            
            // Add highlighted match
            result += `<span class="match-highlight">${this.escapeHtml(match.match)}</span>`;
            
            lastIndex = match.index + match.match.length;
        });

        // Add remaining text
        result += this.escapeHtml(text.substring(lastIndex));

        return result;
    }

    updatePatternInfo() {
        const pattern = this.patternInput.value;
        const flags = this.flagsInput.value;

        if (!pattern) {
            this.patternInfo.innerHTML = '';
            return;
        }

        let info = '';

        // Basic pattern info
        try {
            const regex = new RegExp(pattern, flags);
            info += `<strong>Pattern:</strong> /${pattern}/${flags}<br>`;
            
            // Flag explanations
            if (flags) {
                const flagExplanations = {
                    'g': 'Global (find all matches)',
                    'i': 'Case-insensitive',
                    'm': 'Multiline (^ and $ match line boundaries)',
                    's': 'Dot matches newline',
                    'u': 'Unicode',
                    'y': 'Sticky',
                    'x': 'Extended/verbose (Python/Rust)',
                };

                const activeFlags = flags.split('').map(f => flagExplanations[f] || f).join(', ');
                info += `<strong>Flags:</strong> ${activeFlags}<br>`;
            }

            // Pattern features detection
            const features = [];
            if (pattern.includes('(?=') || pattern.includes('(?!')) {
                features.push('Lookahead assertions');
            }
            if (pattern.includes('(?<=') || pattern.includes('(?<!')) {
                features.push('Lookbehind assertions (not supported in Go)');
            }
            if (/\\\d/.test(pattern)) {
                features.push('Backreferences (not supported in Go/Rust)');
            }
            if (pattern.includes('(?<') || pattern.includes('(?P<')) {
                features.push('Named capture groups');
            }

            if (features.length > 0) {
                info += `<strong>Features:</strong> ${features.join(', ')}`;
            }

        } catch (error) {
            info = `<strong style="color: var(--error-color);">Invalid pattern:</strong> ${error.message}`;
        }

        this.patternInfo.innerHTML = info;
    }

    switchRefTab(tabName) {
        this.refTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        this.refPanels.forEach(panel => {
            panel.classList.toggle('active', panel.id === tabName);
        });
    }

    loadSample() {
        this.testInput.value = SampleText;
    }

    clear() {
        this.patternInput.value = '';
        this.flagsInput.value = '';
        this.testInput.value = '';
        this.resultsContainer.innerHTML = '';
        this.patternInfo.innerHTML = '';
    }

    scrollToResults() {
        this.resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showError(message) {
        this.resultsContainer.innerHTML = `
            <div class="engine-result error">
                <div class="error-message">${message}</div>
            </div>
        `;
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    new RegexPlayground();
});