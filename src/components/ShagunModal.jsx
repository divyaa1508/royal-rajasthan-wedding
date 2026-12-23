import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import { useLang } from '../i18n';

/* Shagun / aashirvaad: UPI QR code ("qrcode" plugin) + UPI app button.
   weddingData.js → extras.shagun.upiId khaali ho to button dikhta hi nahi. */
export default function ShagunModal({ data, onClose }) {
  const { t } = useLang();
  const s = data.extras.shagun;
  const upi = `upi://pay?pa=${encodeURIComponent(s.upiId)}&pn=${encodeURIComponent(s.payeeName || '')}&cu=INR&tn=${encodeURIComponent(
    s.note || 'Shagun',
  )}`;
  const [qr, setQr] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(upi, { width: 520, margin: 1, color: { dark: '#3b0d19', light: '#fffaf0' } })
      .then(setQr)
      .catch(() => setQr(''));
  }, [upi]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(s.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return createPortal(
    <motion.div className="modal-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} role="presentation">
      <motion.div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={t(data.labels.shagun)}
        initial={{ y: 40, scale: 0.94, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3 className="modal-title">🪔 {t(data.labels.shagun)}</h3>
        <p className="modal-note">{t(data.labels.shagunNote)}</p>
        <div className="qr-box">{qr ? <img src={qr} alt="UPI QR code" /> : <span className="qr-wait" />}</div>
        <p className="upi-id">{s.upiId}</p>
        <div className="modal-actions">
          <a className="pill-btn gold-btn" href={upi}>
            {t(data.labels.payUpi)}
          </a>
          <button type="button" className="pill-btn ghost" onClick={copy}>
            {copied ? t(data.labels.upiCopied) : t(data.labels.copyUpi)}
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
