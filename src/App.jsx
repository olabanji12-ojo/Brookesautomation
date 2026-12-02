import React, { useState } from 'react';
import QRCode from 'react-qr-code';

const LIVE_PAGE_URL =
  typeof window !== 'undefined' &&
  window.location.hostname !== '127.0.0.1' &&
  window.location.hostname !== 'localhost'
    ? new URL('./', window.location.href).toString()
    : 'https://brookesautomation.vercel.app/';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Sound Systems & Sound Engineering',
    desc: 'Commercial audio architecture, live sound systems, acoustic calibration, and professional sound engineering.'
  },
  {
    index: '02',
    title: 'SCADA & Industrial Control',
    desc: 'PLC programming, HMI interfaces, telemetry monitoring, safety shutdown logic, and plant control design.'
  },
  {
    index: '03',
    title: 'Panel Building & OT/IT Integration',
    desc: 'Custom Motor Control Center (MCC) panel fabrication, Factory Acceptance Testing (FAT), and plant-to-enterprise integration.'
  },
  {
    index: '04',
    title: 'Brookes Automation Academy',
    desc: 'Hands-on industrial automation bootcamps, practical engineering assessments, and technical training.'
  }
];

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('0803 835 3725');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page-shell">
      <main className="container">
        {/* Minimal Brand Header */}
        <header className="brand-bar">
          <img
            src="./logo_brookes.png"
            alt="Brookes Automation — Sound Systems, Sound Engineering"
            className="brand-logo"
          />
          <span className="location-tag">Lagos · Nigeria</span>
        </header>

        {/* Company Overview */}
        <section className="hero">
          <p className="eyebrow">Brookes Automation</p>
          <h1 className="headline">
            Engineering precision for industry, automation, and sound systems.
          </h1>
          <p className="lead">
            Brookes Automation is an engineering solutions provider delivering
            sound systems, sound engineering, industrial control &amp; SCADA,
            custom panel building, and practical engineering training.
          </p>
        </section>

        {/* Verified Direct Contact */}
        <section className="contact-block" aria-label="Direct Contact">
          <div className="contact-actions">
            <a href="tel:08038353725" className="btn-primary">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call 0803 835 3725
            </a>
            <button type="button" onClick={handleCopyPhone} className="btn-secondary">
              {copied ? 'Copied' : 'Copy number'}
            </button>
          </div>
          <div className="contact-meta">
            <span>12 Oweh Street, Fadeyi, Yaba, Lagos</span>
            <a href="mailto:info@brookesautomations.com">info@brookesautomations.com</a>
          </div>
        </section>

        {/* Core Capabilities */}
        <section aria-label="What We Do">
          <h2 className="section-label">What Brookes Does</h2>
          <div className="services-list">
            {CAPABILITIES.map((item) => (
              <div className="service-item" key={item.index}>
                <span className="service-index">{item.index}</span>
                <div>
                  <h3 className="service-title">{item.title}</h3>
                  <p className="service-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Company Website Link Below */}
        <section className="website-section" aria-label="Company Website">
          <h2 className="section-label">Company Website</h2>
          <a
            href="https://brookesautomation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="website-card"
          >
            <div>
              <div className="website-cta">Click here to check our website</div>
              <div className="website-url">https://brookesautomation.com/</div>
            </div>
            <span className="website-arrow" aria-hidden="true">↗</span>
          </a>
          <p className="website-note">
            Note: If our main website is temporarily offline for updates, please reach us
            directly on <strong>0803 835 3725</strong>.
          </p>
        </section>

        {/* QR Code on Page */}
        <section className="share-qr-section" aria-label="QR Code">
          <h2 className="section-label">QR Code</h2>
          <div className="share-qr-card">
            <div className="share-qr-box">
              <QRCode
                value={LIVE_PAGE_URL}
                size={132}
                level="H"
                fgColor="#05093B"
                bgColor="#FFFFFF"
              />
            </div>
            <div className="share-qr-info">
              <div className="share-qr-title">Scan to open or share this page</div>
              <p className="share-qr-sub">
                Point any phone camera at this code to open Brookes Automation details, services, and direct contact.
              </p>
              <a href="./qr" className="share-qr-link">
                Download print QR ↗
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>Brookes Automation</span>
          <span>+234 803 835 3725</span>
        </footer>
      </main>
    </div>
  );
}
