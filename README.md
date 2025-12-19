[README.md](https://github.com/user-attachments/files/24255305/README.md)
# Acellus Auto Answer Extension

A Microsoft Edge extension that automatically answers questions in the Acellus learning platform.

## ⚠️ Important Disclaimer

This extension is for educational purposes only. Use responsibly and in accordance with your school's academic integrity policies. The developers are not responsible for any academic consequences resulting from the use of this extension.

## Features

- **Auto Answer Detection**: Automatically detects questions on Acellus pages
- **Pattern Recognition**: Recognizes common math and question patterns
- **Multiple Choice Support**: Handles multiple choice questions
- **Customizable Delay**: Adjustable delay between question detection and answer submission
- **Debug Mode**: Detailed logging for troubleshooting
- **Easy Toggle**: Quick enable/disable functionality

## Installation

1. Download or clone this repository
2. Open Microsoft Edge and navigate to `edge://extensions/`
3. Enable "Developer mode" in the bottom left corner
4. Click "Load unpacked" and select the extension folder
5. The extension icon should appear in your toolbar

## Usage

1. Navigate to any Acellus page with questions
2. Click the extension icon in the toolbar
3. Toggle "Enable Auto Answer" to activate the extension
4. Adjust the answer delay if needed (default: 2000ms)
5. The extension will automatically detect and answer questions

## Settings

- **Enable Auto Answer**: Main toggle to activate/deactivate the extension
- **Answer Delay**: Time delay before submitting answers (500-5000ms)
- **Debug Mode**: Enable detailed console logging for troubleshooting

## Supported Question Types

The extension currently supports:
- Basic arithmetic (addition, subtraction, multiplication, division)
- Simple algebra equations
- Multiple choice questions
- Text input questions

## File Structure

```
acellus-auto-answer/
├── manifest.json          # Extension configuration
├── background/
│   └── background.js      # Background service worker
├── content/
│   └── content.js         # Main auto-answer logic
├── popup/
│   ├── popup.html         # Extension popup interface
│   ├── popup.css          # Popup styling
│   └── popup.js           # Popup functionality
├── icons/                 # Extension icons
└── README.md              # This file
```

## Development

To modify or extend the extension:

1. Edit the relevant files
2. Reload the extension inedge://extensions/
3. Test your changes on Acellus pages

### Adding New Question Patterns

To add support for new question types, modify the `questionPatterns` array in `content/content.js`:

```javascript
this.questionPatterns = [
  {
    pattern: /your regex pattern here/i,
    solver: (match) => {
      // Your solving logic here
      return answer;
    }
  }
];
```

## Troubleshooting

- **Extension not working**: Ensure you're on an Acellus page and the extension is enabled
- **Questions not detected**: Try enabling debug mode to see console logs
- **Answers not submitting**: Check if the page layout has changed or increase the answer delay
- **Connection failed**: Refresh the Acellus page and try again

## Privacy

This extension:
- Only runs on Acellus domains
- Does not collect or transmit personal data
- Stores settings locally in your browser
- Does not communicate with external servers

## License

This project is for educational purposes only. Use at your own risk and in accordance with your institution's policies.

## Contributing

If you'd like to contribute improvements or bug fixes:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Version History

- **v1.0.0**: Initial release with basic auto-answer functionality
