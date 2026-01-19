# QR Code Generator

Generate QR codes from text, URLs, or any data with customization options.

## Features

- **Generate QR Codes** - From any text or URL
- **Customization** - Adjust size and error correction level
- **Color Options** - Choose foreground and background colors
- **Download** - Save as PNG image
- **Live Preview** - See changes in real-time
- **Error Correction** - Low, Medium, Quartile, High levels
- **Responsive** - Works on all devices
- **Dark Theme** - Easy on the eyes

## Installation

```bash
npm install
```

## Usage

Start the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## How to Use

1. Enter text or URL in the input field
2. Customize size (100-1000px)
3. Choose error correction level
4. Pick foreground and background colors
5. Click "Download QR Code" to save as PNG

## Error Correction Levels

- **Low (L)** - ~7% error correction
- **Medium (M)** - ~15% error correction (default)
- **Quartile (Q)** - ~25% error correction
- **High (H)** - ~30% error correction

Higher error correction allows the QR code to be read even if partially damaged or obscured.

## Technologies

- React 18
- Vite
- [qrcode](https://www.npmjs.com/package/qrcode) library
- Lucide React for icons

## License

MIT License - see LICENSE file for details
# qr-code-generator
