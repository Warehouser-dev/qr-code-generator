import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download } from 'lucide-react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [size, setSize] = useState(300);
  const [errorLevel, setErrorLevel] = useState('M');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const canvasRef = useRef(null);

  useEffect(() => {
    if (text && canvasRef.current) {
      generateQR();
    }
  }, [text, size, errorLevel, fgColor, bgColor]);

  const generateQR = async () => {
    try {
      await QRCode.toCanvas(canvasRef.current, text, {
        width: size,
        margin: 2,
        errorCorrectionLevel: errorLevel,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      });
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  };

  const downloadQR = () => {
    if (!canvasRef.current) return;

    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = url;
    link.click();
  };

  return (
    <div className="container">
      <header>
        <h1>
          <QrCode size={36} />
          QR Code Generator
        </h1>
        <p className="subtitle">Generate QR codes from any text or URL</p>
      </header>

      <div className="content">
        <div className="input-section">
          <div className="form-group">
            <label htmlFor="text">Text or URL</label>
            <textarea
              id="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text, URL, or any data..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="size">Size (px)</label>
            <input
              type="number"
              id="size"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              min="100"
              max="1000"
              step="50"
            />
          </div>

          <div className="form-group">
            <label htmlFor="errorLevel">Error Correction</label>
            <select
              id="errorLevel"
              value={errorLevel}
              onChange={(e) => setErrorLevel(e.target.value)}
            >
              <option value="L">Low (~7%)</option>
              <option value="M">Medium (~15%)</option>
              <option value="Q">Quartile (~25%)</option>
              <option value="H">High (~30%)</option>
            </select>
          </div>

          <div className="color-group">
            <div className="color-input-wrapper">
              <label>Foreground</label>
              <div className="color-picker">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                />
                <input
                  type="text"
                  className="color-hex"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                />
              </div>
            </div>

            <div className="color-input-wrapper">
              <label>Background</label>
              <div className="color-picker">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                />
                <input
                  type="text"
                  className="color-hex"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="preview-section">
          <div className="qr-preview">
            {text ? (
              <canvas ref={canvasRef} />
            ) : (
              <div className="empty-state">
                <QrCode size={64} strokeWidth={1.5} />
                <p>Enter text to generate QR code</p>
              </div>
            )}
          </div>

          <button
            className="download-btn"
            onClick={downloadQR}
            disabled={!text}
          >
            <Download size={20} />
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
