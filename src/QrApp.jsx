import React, { useRef, useState } from 'react';
import QRCode from 'react-qr-code';

const isLocalLoopback =
  typeof window !== 'undefined' &&
  (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');

const DEFAULT_QR_URL =
  typeof window !== 'undefined' && !isLocalLoopback
    ? new URL('./', window.location.href).toString()
    : 'https://brookesautomation.vercel.app/';

export default function QrApp() {
  const [targetUrl, setTargetUrl] = useState(DEFAULT_QR_URL);
  const svgWrapRef = useRef(null);
  const cleanUrl = targetUrl.trim();

  const downloadSvg = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg || !cleanUrl) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'brookes-automation-qr.svg';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const downloadPng = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg || !cleanUrl) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const svgUrl = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      const size = 2048;
      const pad = 160;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);
      URL.revokeObjectURL(svgUrl);
      const a = document.createElement('a');
      a.href = c.toDataURL('image/png');
      a.download = 'brookes-automation-qr-2048.png';
      a.click();
    };
    img.src = svgUrl;
  };

  return (
    <div className="page-shell">
      <main className="container">
        <header className="brand-bar">
          <img
            src="./logo_brookes.png"
            alt="Brookes Automation"
            className="brand-logo"
          />
          <a href="./" className="btn-secondary" style={{ padding: '8px 14px', fontSize: '13px', textDecoration: 'none' }}>
            View Info Page
          </a>
        </header>

        <section className="hero" style={{ paddingBottom: '20px' }}>
          <p className="eyebrow">QR Code Generator</p>
          <h1 className="headline">Brookes Info Page QR</h1>
          <p className="lead">
            Once this page is deployed (e.g. on Vercel), opening <code>/qr.html</code> there
            automatically creates the QR code pointing to your live Brookes info page — or paste
            your live URL below.
          </p>
        </section>

        <div className="qr-input-group">
          <label htmlFor="qr-url" className="section-label">Hosted Info Page URL (where the QR sends people)</label>
          <input
            id="qr-url"
            type="url"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="https://brookes-automation.vercel.app/"
            className="qr-input"
          />
        </div>

        <div className="qr-card">
          <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--ink)' }}>
            Scan to Open Brookes Info Page
          </div>
          {cleanUrl ? (
            <>
              <div className="qr-frame" ref={svgWrapRef}>
                <QRCode
                  value={cleanUrl}
                  size={240}
                  level="H"
                  fgColor="#05093B"
                  bgColor="#FFFFFF"
                />
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--accent)', wordBreak: 'break-all', marginBottom: '8px' }}>
                {cleanUrl}
              </div>
            </>
          ) : (
            <div className="qr-placeholder">
              Deploy <code>brookes-qr</code> to Vercel first, then open <code>/qr.html</code> on that
              live link (or paste your Vercel URL above) to generate your scannable QR code.
            </div>
          )}
          <div style={{ fontSize: '13.5px', color: 'var(--ink-soft)', marginBottom: '18px' }}>
            Call: <strong>0803 835 3725</strong>
          </div>
          <div className="contact-actions">
            <button
              type="button"
              onClick={downloadPng}
              disabled={!cleanUrl}
              className="btn-primary"
              style={{ border: 'none', cursor: cleanUrl ? 'pointer' : 'not-allowed', opacity: cleanUrl ? 1 : 0.45 }}
            >
              Download Print PNG (2048px)
            </button>
            <button
              type="button"
              onClick={downloadSvg}
              disabled={!cleanUrl}
              className="btn-secondary"
              style={{ cursor: cleanUrl ? 'pointer' : 'not-allowed', opacity: cleanUrl ? 1 : 0.45 }}
            >
              Download SVG
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

