# GD API Response Editor

**Created by Ganesh Datta**

A powerful Chrome/Edge extension that allows developers to intercept, monitor, and modify API responses with an intuitive interface. Perfect for testing, debugging, and development workflows.

## 🚀 Features

### Core Functionality
- **Smart URL Matching**: Support for wildcards and regex patterns
- **Multi-format Support**: JSON, XML, plain text responses
- **Advanced Response Control**: Custom status codes, delays, headers
- **Dynamic Variables**: Use `{{timestamp}}`, `{{date}}`, `{{random}}` in responses
- **Deep Interception**: Works with fetch(), XMLHttpRequest, and modern frameworks

### User Experience
- **Tabbed Interface**: Organized Rules, Monitor, and Templates sections
- **Auto-detection**: Smart API URL discovery from current page
- **Template Library**: Pre-built response templates for common use cases
- **Real-time Monitoring**: Track intercepted requests with analytics
- **Import/Export**: Backup and share rule configurations

### Developer Tools
- **JSON Validation**: Real-time syntax checking and formatting
- **Mock Data Generation**: AI-powered response generation
- **Request Analytics**: Monitor API usage patterns
- **Context Menu Integration**: Quick rule creation from any page
- **Performance Optimized**: Minimal impact on page load times

## 📦 Installation

1. Clone or download this repository
2. Open Chrome/Edge and navigate to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. Enable "Developer mode" (toggle in top-right)
4. Click "Load unpacked" and select the extension directory
5. Pin the extension to your toolbar for easy access

## 🎯 Usage Guide

### Creating Rules
1. Click the GD API Response Editor icon
2. Enter API URL pattern (e.g., `*api.example.com/users*`)
3. Choose response format (JSON/XML/Text)
4. Enter your custom response with optional dynamic variables
5. Set advanced options (status code, delay)
6. Save and enable the rule

### Monitoring Requests
1. Switch to the "Monitor" tab
2. Click "Start Monitoring" to track API calls
3. View real-time statistics and request patterns
4. Use data to optimize your rules

### Using Templates
1. Go to the "Templates" tab
2. Select from pre-built templates (User, Product, Error)
3. Templates auto-populate in the Rules tab
4. Customize as needed for your use case

## 🔧 Advanced Features

### Dynamic Variables
- `{{timestamp}}` - Current Unix timestamp
- `{{date}}` - ISO date string
- `{{random}}` - Random decimal (0-1)

### URL Patterns
- Exact match: `https://api.example.com/users`
- Wildcard: `*api.example.com/users*`
- Multiple endpoints: `*api.example.com/users|products*`

### Response Customization
- Status codes: 200, 404, 500, etc.
- Response delays: Simulate network latency
- Content types: JSON, XML, plain text
- Custom headers: Full control over response headers

## 🛡️ Privacy & Security

- **Local Storage Only**: All rules stored in browser, never transmitted
- **Selective Interception**: Only affects URLs you specify
- **No External Dependencies**: Fully self-contained extension
- **Open Source**: Full transparency of functionality
- **Minimal Permissions**: Only requests necessary browser APIs

## 🏗️ Technical Architecture

### Built With
- **Manifest V3**: Latest Chrome extension standard
- **Service Worker**: Background processing and rule management
- **Content Scripts**: Deep request interception
- **Modern JavaScript**: ES6+ features and async/await
- **CSS Grid/Flexbox**: Responsive, modern UI design

### Browser Compatibility
- Chrome 88+
- Edge 88+
- Chromium-based browsers

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines and submit pull requests for any improvements.

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Creator

**Ganesh Datta**  
Full-stack developer passionate about creating tools that enhance developer productivity.

---

*GD API Response Editor - Making API testing and development more efficient, one request at a time.*
