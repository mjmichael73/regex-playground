# 🎯 Regex Playground - Multi-Language Regex Tester

Test regex patterns across different programming languages and see engine-specific differences instantly. Perfect for ensuring regex portability across JavaScript, Python, Go, and Rust.

## ✨ Features

### 🔄 Multi-Engine Testing
- **JavaScript** - Native browser regex engine
- **Python (re)** - Python's built-in regex module
- **Go (regexp)** - Go's RE2-based engine
- **Rust (regex)** - Rust's regex crate

### 🎨 Visual Highlighting
- Matches highlighted in test text
- Capture group visualization
- Match count and statistics
- Side-by-side engine comparison

### ⚠️ Engine Differences
- Automatic detection of unsupported features
- Warning messages for compatibility issues
- Feature comparison table
- Engine-specific limitations highlighted

### 📚 Learning Resources
- Common pattern library
- Syntax quick reference
- Real-world examples
- Interactive pattern cards

## 🚀 Live Demo

Visit: [https://yourusername.github.io/regex-playground](https://yourusername.github.io/regex-playground)

## 🔍 Key Differences Between Engines

| Feature | JavaScript | Python | Go | Rust |
|---------|-----------|--------|-----|------|
| Lookahead `(?=...)` | ✅ | ✅ | ❌ | ✅ |
| Lookbehind `(?<=...)` | ✅ | ✅ | ❌ | ✅ |
| Backreferences `\1` | ✅ | ✅ | ❌ | ❌ |
| Named Groups | ✅ | ✅ | ✅ | ✅ |
| Unicode | ✅ | ✅ | ✅ | ✅ |

## 💡 Use Cases

### Cross-Platform Development
Test regex patterns before using them across different languages to ensure compatibility.

### Learning Regex
Understand how the same pattern behaves differently across engines.

### Debugging
Quickly test and validate patterns with real-time feedback.

### Migration
When porting code between languages, verify regex compatibility.

## 📖 Usage

1. **Select Engines** - Choose which regex engines to test against
2. **Enter Pattern** - Type your regex pattern (supports all standard syntax)
3. **Add Flags** - Click flag hints or type directly (g, i, m, s, u, x)
4. **Test String** - Enter or paste text to test against
5. **Run Test** - Click "Test Pattern" or press Ctrl+Enter
6. **View Results** - See matches highlighted for each engine

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Run test
- Click flag hints to toggle flags

## 🎓 Common Patterns Included

- Email addresses
- Phone numbers
- URLs
- IP addresses
- Hex colors
- Dates
- Passwords
- And more...

## 🛠️ Technologies

- Pure JavaScript (no frameworks)
- CSS3 for styling
- No external dependencies
- Client-side only (privacy-focused)

## 🔐 Privacy

All regex testing happens entirely in your browser. Patterns and test strings never leave your device.

## 💻 Local Development

```bash
# Clone repository
git clone https://github.com/yourusername/regex-playground.git
cd regex-playground

# Serve locally
python -m http.server 8000
# or
npx serve