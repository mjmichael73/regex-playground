// Regex engine implementations and simulators

const RegexEngines = {
    // JavaScript native implementation
    javascript: {
        name: 'JavaScript',
        icon: '🟨',
        test(pattern, flags, testString) {
            try {
                const regex = new RegExp(pattern, flags);
                const matches = [];
                let match;

                if (flags.includes('g')) {
                    while ((match = regex.exec(testString)) !== null) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                } else {
                    match = regex.exec(testString);
                    if (match) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                }

                return {
                    success: true,
                    matches: matches,
                    count: matches.length,
                    warnings: []
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }
    },

    // Python re module simulator
    python: {
        name: 'Python (re)',
        icon: '🐍',
        test(pattern, flags, testString) {
            try {
                // Python uses different flag syntax
                let jsFlags = this.convertFlags(flags);
                const regex = new RegExp(pattern, jsFlags);
                const matches = [];
                let match;

                const warnings = [];
                
                // Check for Python-specific features
                if (pattern.includes('(?P<')) {
                    warnings.push('Named groups syntax differs: Python uses (?P<name>...) vs JS (?<name>...)');
                }
                
                if (pattern.includes('(?#')) {
                    warnings.push('Python supports inline comments (?#...), JavaScript does not');
                }

                if (jsFlags.includes('g')) {
                    while ((match = regex.exec(testString)) !== null) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                } else {
                    match = regex.exec(testString);
                    if (match) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                }

                return {
                    success: true,
                    matches: matches,
                    count: matches.length,
                    warnings: warnings
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        },

        convertFlags(flags) {
            // Python flag conversions
            let jsFlags = flags.replace(/[xLasu]/, ''); // Remove Python-only flags
            return jsFlags;
        }
    },

    // Go regexp simulator
    go: {
        name: 'Go (regexp)',
        icon: '🐹',
        test(pattern, flags, testString) {
            const limitations = [];
            const warnings = [];

            // Check for unsupported features
            if (pattern.includes('(?=') || pattern.includes('(?!')) {
                return {
                    success: false,
                    error: 'Go does not support lookahead assertions (?=...) or (?!...)'
                };
            }

            if (pattern.includes('(?<=') || pattern.includes('(?<!')) {
                return {
                    success: false,
                    error: 'Go does not support lookbehind assertions (?<=...) or (?<!...)'
                };
            }

            if (/\\[1-9]/.test(pattern)) {
                return {
                    success: false,
                    error: 'Go does not support backreferences (\\1, \\2, etc.)'
                };
            }

            try {
                // Go uses RE2 syntax, which is more limited
                const regex = new RegExp(pattern, flags.replace(/[^gim]/, ''));
                const matches = [];
                let match;

                if (flags.includes('g')) {
                    while ((match = regex.exec(testString)) !== null) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                } else {
                    match = regex.exec(testString);
                    if (match) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                }

                warnings.push('Go uses RE2 engine with limited features (no backreferences, lookaround)');

                return {
                    success: true,
                    matches: matches,
                    count: matches.length,
                    warnings: warnings
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }
    },

    // Rust regex simulator
    rust: {
        name: 'Rust (regex)',
        icon: '🦀',
        test(pattern, flags, testString) {
            const warnings = [];

            // Check for unsupported features
            if (/\\[1-9]/.test(pattern)) {
                return {
                    success: false,
                    error: 'Rust regex crate does not support backreferences (\\1, \\2, etc.)'
                };
            }

            try {
                const regex = new RegExp(pattern, flags.replace(/[^gim]/, ''));
                const matches = [];
                let match;

                if (flags.includes('g')) {
                    while ((match = regex.exec(testString)) !== null) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                } else {
                    match = regex.exec(testString);
                    if (match) {
                        matches.push({
                            match: match[0],
                            index: match.index,
                            groups: match.slice(1),
                            namedGroups: match.groups || {}
                        });
                    }
                }

                if (pattern.includes('(?P<')) {
                    warnings.push('Rust uses (?P<name>...) for named groups like Python');
                }

                warnings.push('Rust regex crate does not support backreferences');

                return {
                    success: true,
                    matches: matches,
                    count: matches.length,
                    warnings: warnings
                };
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }
        }
    }
};