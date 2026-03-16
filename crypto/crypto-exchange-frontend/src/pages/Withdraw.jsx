import { useState } from 'react';
import { useNotifications } from '../context/NotificationContext';
import { useLanguage } from '../context/LanguageContext';
import '../styles/components/withdraw.css';

const METHODS = [
  { id: 'bank', icon: '🏦', name: 'Bank Transfer', desc: 'Withdraw to your bank account', fee: '0%', time: '1–3 business days' },
  { id: 'card', icon: '💳', name: 'Debit / Credit Card', desc: 'Instant withdrawal to card', fee: '1.5%', time: 'Instant' },
  { id: 'paypal', icon: '🅿', name: 'PayPal', desc: 'Withdraw to your PayPal account', fee: '2%', time: 'Within 1 hour' },
];

const CRYPTO_NETWORKS = {
  BTC: ['Bitcoin (BTC)'],
  ETH: ['Ethereum (ERC-20)', 'Arbitrum', 'Optimism'],
  USDT: ['Ethereum (ERC-20)', 'Tron (TRC-20)', 'BNB Smart Chain (BEP-20)'],
  BNB: ['BNB Smart Chain (BEP-20)'],
  SOL: ['Solana'],
  USDC: ['Ethereum (ERC-20)', 'Solana', 'Polygon'],
};

function Withdraw() {
  const { addNotification } = useNotifications();
  const { t } = useLanguage();
  const [tab, setTab] = useState('fiat');
  const [method, setMethod] = useState('bank');
  const [amount, setAmount] = useState('');
  const [cryptoAsset, setCryptoAsset] = useState('BTC');
  const [network, setNetwork] = useState('Bitcoin (BTC)');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFiatSubmit = (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setAmount('');
      addNotification({ type: 'success', title: 'Withdrawal Submitted', message: `$${amount} withdrawal is being processed.` });
    }, 1200);
  };

  const handleCryptoSubmit = (e) => {
    e.preventDefault();
    if (!amount || !address) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setAmount('');
      setAddress('');
      addNotification({ type: 'success', title: 'Withdrawal Submitted', message: `${amount} ${cryptoAsset} sent to ${address.slice(0, 8)}…` });
    }, 1200);
  };

  const selectedMethod = METHODS.find(m => m.id === method);

  return (
    <main className="withdraw-page">
      <div className="wd-header fi">
        <div className="wd-title">{t('withdraw')}</div>
        <div className="wd-subtitle">{t('withdrawSubtitle')}</div>
      </div>

      <div className="wd-tabs fi" style={{ animationDelay: '.06s' }}>
        <button className={`wd-tab ${tab === 'fiat' ? 'on' : ''}`} onClick={() => setTab('fiat')}>💵 {t('fiatCurrency')}</button>
        <button className={`wd-tab ${tab === 'crypto' ? 'on' : ''}`} onClick={() => setTab('crypto')}>₿ {t('cryptocurrency')}</button>
      </div>

      {tab === 'fiat' && (
        <div className="wd-body fi" style={{ animationDelay: '.1s' }}>
          <div className="wd-card">
            <div className="wd-section-title">{t('selectWithdrawMethod')}</div>
            <div className="wd-methods">
              {METHODS.map(m => (
                <div
                  key={m.id}
                  className={`wd-method ${method === m.id ? 'on' : ''}`}
                  onClick={() => setMethod(m.id)}
                >
                  <div className="wd-method-icon">{m.icon}</div>
                  <div className="wd-method-info">
                    <div className="wd-method-name">{m.name}</div>
                    <div className="wd-method-desc">{m.desc}</div>
                  </div>
                  <div className="wd-method-meta">
                    <div className="wd-method-fee">{m.fee}</div>
                    <div className="wd-method-time">{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="wd-card">
            <div className="wd-section-title">{t('withdrawalDetails')}</div>
            <form className="wd-form" onSubmit={handleFiatSubmit}>
              <div className="wd-field">
                <label>Amount (USD)</label>
                <div className="wd-input-wrap">
                  <span className="wd-prefix">$</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    min="10"
                    step="0.01"
                  />
                  <button type="button" className="wd-max" onClick={() => setAmount('10000')}>MAX</button>
                </div>
              </div>

              {method === 'bank' && (
                <>
                  <div className="wd-field">
                    <label>Bank Account</label>
                    <select className="wd-select">
                      <option>Chase Bank — ****4821</option>
                      <option>Bank of America — ****2290</option>
                    </select>
                  </div>
                </>
              )}

              {method === 'card' && (
                <div className="wd-field">
                  <label>Card</label>
                  <select className="wd-select">
                    <option>Visa — ****4242</option>
                    <option>Mastercard — ****8888</option>
                  </select>
                </div>
              )}

              {method === 'paypal' && (
                <div className="wd-field">
                  <label>PayPal Email</label>
                  <input type="email" placeholder="[email]" className="wd-input" />
                </div>
              )}

              {selectedMethod && amount && (
                <div className="wd-summary">
                  <div className="wd-summary-row">
                    <span>Amount</span><span>${parseFloat(amount || 0).toFixed(2)}</span>
                  </div>
                  <div className="wd-summary-row">
                    <span>Fee ({selectedMethod.fee})</span>
                    <span>-${(parseFloat(amount || 0) * (parseFloat(selectedMethod.fee) / 100)).toFixed(2)}</span>
                  </div>
                  <div className="wd-summary-row total">
                    <span>You Receive</span>
                    <span>${(parseFloat(amount || 0) * (1 - parseFloat(selectedMethod.fee) / 100)).toFixed(2)}</span>
                  </div>
                  <div className="wd-summary-row">
                    <span>Processing Time</span><span>{selectedMethod.time}</span>
                  </div>
                </div>
              )}

              <button type="submit" className="wd-submit" disabled={submitting || !amount}>
                {submitting ? t('processing') : t('withdrawFunds')}
              </button>
            </form>
          </div>
        </div>
      )}

      {tab === 'crypto' && (
        <div className="wd-body fi" style={{ animationDelay: '.1s' }}>
          <div className="wd-card">
            <div className="wd-section-title">{t('cryptoWithdrawal')}</div>
            <form className="wd-form" onSubmit={handleCryptoSubmit}>
              <div className="wd-row">
                <div className="wd-field">
                  <label>Asset</label>
                  <select
                    className="wd-select"
                    value={cryptoAsset}
                    onChange={e => { setCryptoAsset(e.target.value); setNetwork(CRYPTO_NETWORKS[e.target.value][0]); }}
                  >
                    {Object.keys(CRYPTO_NETWORKS).map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div className="wd-field">
                  <label>Network</label>
                  <select className="wd-select" value={network} onChange={e => setNetwork(e.target.value)}>
                    {CRYPTO_NETWORKS[cryptoAsset].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>

              <div className="wd-field">
                <label>Recipient Address</label>
                <input
                  type="text"
                  className="wd-input mono"
                  placeholder="Enter wallet address…"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>

              <div className="wd-field">
                <label>Amount ({cryptoAsset})</label>
                <div className="wd-input-wrap">
                  <input
                    type="number"
                    placeholder="0.00000000"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    step="any"
                    min="0"
                  />
                  <button type="button" className="wd-max" onClick={() => setAmount('1.5')}>MAX</button>
                </div>
              </div>

              <div className="wd-warning">
                ⚠ Double-check the address and network. Crypto withdrawals are irreversible.
              </div>

              <button type="submit" className="wd-submit" disabled={submitting || !amount || !address}>
                {submitting ? t('sending') : `${t('send')} ${cryptoAsset}`}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Withdraw;
