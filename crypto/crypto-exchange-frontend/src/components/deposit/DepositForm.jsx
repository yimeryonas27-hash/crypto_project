import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useNotifications } from '../../context/NotificationContext';
import '../../styles/components/deposit.css';

export const DepositForm = () => {
  const { addNotification } = useNotifications();
  const [depositMethod, setDepositMethod] = useState('crypto');
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [selectedNetwork, setSelectedNetwork] = useState('BTTC');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [cardAmount, setCardAmount] = useState('');
  const [bankAmount, setBankAmount] = useState('');
  const [ewalletAmount, setEwalletAmount] = useState('');

  const cryptoOptions = [
    { 
      symbol: 'BTC', 
      name: 'Bitcoin (BTC)', 
      icon: '₿',
      minDeposit: '0.001 BTC',
      confirmations: 3,
      arrivalTime: '30-60 min'
    },
    { 
      symbol: 'ETH', 
      name: 'Ethereum (ETH)', 
      icon: 'Ξ',
      minDeposit: '0.01 ETH',
      confirmations: 12,
      arrivalTime: '5-15 min'
    },
    { 
      symbol: 'USDT', 
      name: 'Tether (USDT)', 
      icon: '₮',
      minDeposit: '10 USDT',
      confirmations: 12,
      arrivalTime: '5-15 min'
    },
    { 
      symbol: 'USDC', 
      name: 'USD Coin (USDC)', 
      icon: '$',
      minDeposit: '10 USDC',
      confirmations: 12,
      arrivalTime: '5-15 min'
    },
    { 
      symbol: 'BNB', 
      name: 'Binance Coin (BNB)', 
      icon: 'B',
      minDeposit: '0.01 BNB',
      confirmations: 15,
      arrivalTime: '3-10 min'
    },
    { 
      symbol: 'SOL', 
      name: 'Solana (SOL)', 
      icon: '◎',
      minDeposit: '0.1 SOL',
      confirmations: 32,
      arrivalTime: '1-3 min'
    },
    { 
      symbol: 'XRP', 
      name: 'Ripple (XRP)', 
      icon: 'X',
      minDeposit: '10 XRP',
      confirmations: 1,
      arrivalTime: '1-5 min'
    },
    { 
      symbol: 'ADA', 
      name: 'Cardano (ADA)', 
      icon: '₳',
      minDeposit: '10 ADA',
      confirmations: 15,
      arrivalTime: '5-10 min'
    },
    { 
      symbol: 'DOGE', 
      name: 'Dogecoin (DOGE)', 
      icon: 'Ð',
      minDeposit: '50 DOGE',
      confirmations: 6,
      arrivalTime: '10-20 min'
    },
    { 
      symbol: 'MATIC', 
      name: 'Polygon (MATIC)', 
      icon: 'M',
      minDeposit: '10 MATIC',
      confirmations: 128,
      arrivalTime: '2-5 min'
    },
    { 
      symbol: 'DOT', 
      name: 'Polkadot (DOT)', 
      icon: '●',
      minDeposit: '1 DOT',
      confirmations: 10,
      arrivalTime: '5-15 min'
    },
    { 
      symbol: 'AVAX', 
      name: 'Avalanche (AVAX)', 
      icon: 'A',
      minDeposit: '0.1 AVAX',
      confirmations: 1,
      arrivalTime: '1-3 min'
    },
    { 
      symbol: 'SHIB', 
      name: 'Shiba Inu (SHIB)', 
      icon: '🐕',
      minDeposit: '1000000 SHIB',
      confirmations: 12,
      arrivalTime: '5-15 min'
    },
    { 
      symbol: 'LTC', 
      name: 'Litecoin (LTC)', 
      icon: 'Ł',
      minDeposit: '0.01 LTC',
      confirmations: 6,
      arrivalTime: '15-30 min'
    },
    { 
      symbol: 'TRX', 
      name: 'TRON (TRX)', 
      icon: 'T',
      minDeposit: '100 TRX',
      confirmations: 19,
      arrivalTime: '3-5 min'
    }
  ];

  const networkOptions = ['BTTC', 'BTC (SegWit)', 'BEP20 (BSC)', 'ERC20'];
  const depositAddress = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';
  const currencies = [
    { code: 'USD', name: 'U.S Dollar', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', flag: '🇬🇧' }
  ];

  const paymentMethods = {
    card: { min: 10, max: 10000, fee: 1.5, time: 'Instant' },
    bank: { min: 50, max: 50000, fee: 0, time: '1-3 business days' },
    ewallet: { min: 20, max: 5000, fee: 2.0, time: '5-30 minutes' }
  };

  const quickAmounts = [100, 500, 1000, 5000];

  const selectedCryptoData = cryptoOptions.find(c => c.symbol === selectedCrypto);

  const handleAlternativeDeposit = (method) => {
    addNotification('info', `Redirecting to ${method} payment gateway...`);
    setTimeout(() => {
      addNotification('success', `${method} deposit initiated successfully!`);
    }, 1500);
  };

  const handleFiatDeposit = (method, amount, methodKey) => {
    if (!amount || parseFloat(amount) <= 0) {
      addNotification('error', 'Please enter a valid amount');
      return;
    }

    const numAmount = parseFloat(amount);
    const limits = paymentMethods[methodKey];

    if (numAmount < limits.min) {
      addNotification('error', `Minimum deposit amount is $${limits.min}`);
      return;
    }

    if (numAmount > limits.max) {
      addNotification('error', `Maximum deposit amount is $${limits.max}`);
      return;
    }

    addNotification('info', `Processing ${method} deposit of $${amount}...`);
    setTimeout(() => {
      addNotification('success', `${method} deposit of $${amount} initiated successfully!`);
      // Clear the amount field
      if (methodKey === 'card') setCardAmount('');
      if (methodKey === 'bank') setBankAmount('');
      if (methodKey === 'ewallet') setEwalletAmount('');
    }, 1500);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(depositAddress);
    addNotification('success', 'Deposit address copied to clipboard!');
  };

  const handleContactSupport = () => {
    addNotification('info', 'Opening support chat...');
    setTimeout(() => {
      addNotification('success', 'Support team will assist you shortly!');
    }, 1000);
  };

  return (
    <div className="deposit-container-new">
      <div className="deposit-method-tabs">
        <button 
          className={`method-tab ${depositMethod === 'crypto' ? 'active' : ''}`}
          onClick={() => setDepositMethod('crypto')}
        >
          Crypto Deposit
        </button>
        <button 
          className={`method-tab ${depositMethod === 'fiat' ? 'active' : ''}`}
          onClick={() => setDepositMethod('fiat')}
        >
          Fiat Deposit
        </button>
      </div>

      {depositMethod === 'crypto' ? (
        <>
          <div className="deposit-section-new">
            <label className="deposit-label-new">Select Cryptocurrency</label>
            <div className="crypto-select-wrapper">
              <div className="crypto-icon-select">₿</div>
              <select 
                className="crypto-select-new"
                value={selectedCrypto}
                onChange={(e) => setSelectedCrypto(e.target.value)}
              >
                {cryptoOptions.map(crypto => (
                  <option key={crypto.symbol} value={crypto.symbol}>{crypto.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="deposit-section-new">
            <label className="deposit-label-new">Select Network</label>
            <div className="network-buttons">
              {networkOptions.map(network => (
                <button
                  key={network}
                  className={`network-btn ${selectedNetwork === network ? 'active' : ''}`}
                  onClick={() => setSelectedNetwork(network)}
                >
                  {network}
                </button>
              ))}
            </div>
          </div>

          <div className="deposit-address-section">
            <div className="qr-code-box">
              <QRCodeSVG 
                value={depositAddress}
                size={160}
                bgColor="transparent"
                fgColor="#ffffff"
                level="H"
                includeMargin={true}
              />
            </div>
            <div className="address-info-box">
              <label className="deposit-label-new">BTC Deposit Address</label>
              <div className="address-display">
                <span className="btc-icon">₿</span>
                <span className="address-value">{depositAddress}</span>
                <button className="copy-icon-btn" onClick={handleCopyAddress}>
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                  </svg>
                </button>
              </div>
              <button className="copy-address-btn" onClick={handleCopyAddress}>
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                </svg>
                Copy Address
              </button>
              <div className="deposit-warnings">
                <p>• Send only {selectedCryptoData?.name.split(' ')[0]} ({selectedCrypto}) to this address.</p>
                <p>• Minimum Deposit: {selectedCryptoData?.minDeposit}</p>
                <p>• Please ensure the network is correct.</p>
              </div>
            </div>
          </div>

          <div className="crypto-deposit-info">
            <div className="crypto-info-card">
              <div className="info-icon">⏱️</div>
              <div className="info-content">
                <div className="info-label">Estimated Arrival</div>
                <div className="info-value">{selectedCryptoData?.arrivalTime}</div>
              </div>
            </div>
            <div className="crypto-info-card">
              <div className="info-icon">✓</div>
              <div className="info-content">
                <div className="info-label">Confirmations Required</div>
                <div className="info-value">{selectedCryptoData?.confirmations} blocks</div>
              </div>
            </div>
            <div className="crypto-info-card">
              <div className="info-icon">💰</div>
              <div className="info-content">
                <div className="info-label">Minimum Deposit</div>
                <div className="info-value">{selectedCryptoData?.minDeposit}</div>
              </div>
            </div>
            <div className="crypto-info-card">
              <div className="info-icon">🔒</div>
              <div className="info-content">
                <div className="info-label">Security</div>
                <div className="info-value">SSL Encrypted</div>
              </div>
            </div>
          </div>

          <div className="alternative-methods-section">
            <h3 className="section-title-new">Alternative Payment Methods</h3>
            <div className="payment-methods-grid">
              <div className="payment-method-card">
                <div className="payment-icon">💳</div>
                <h4>Credit / Debit Card</h4>
                <p>Deposit funds instantly</p>
                <button className="deposit-btn-small" onClick={() => handleAlternativeDeposit('Credit/Debit Card')}>Deposit</button>
              </div>
              <div className="payment-method-card">
                <div className="payment-icon">🏦</div>
                <h4>Bank Transfer</h4>
                <p>Transfer via your bank account</p>
                <button className="deposit-btn-small" onClick={() => handleAlternativeDeposit('Bank Transfer')}>Deposit</button>
              </div>
              <div className="payment-method-card">
                <div className="payment-icon">💰</div>
                <h4>PayPal</h4>
                <p>Deposit with PayPal</p>
                <button className="deposit-btn-small" onClick={() => handleAlternativeDeposit('PayPal')}>Deposit</button>
              </div>
              <div className="payment-method-card">
                <div className="payment-icon">👛</div>
                <h4>E-Wallets</h4>
                <p>Use Skrill, Neteller & more</p>
                <button className="deposit-btn-small" onClick={() => handleAlternativeDeposit('E-Wallets')}>Deposit</button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="deposit-section-new">
            <label className="deposit-label-new">Select Currency</label>
            <div className="crypto-select-wrapper">
              <div className="crypto-icon-select">🇺🇸</div>
              <select 
                className="crypto-select-new"
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
              >
                {currencies.map(curr => (
                  <option key={curr.code} value={curr.code}>{curr.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="deposit-section-new">
            <label className="deposit-label-new">Select Deposit Method</label>
            <div className="fiat-payment-methods">
              <div className="fiat-method-card">
                <div className="method-header">
                  <div className="method-icon-large">💳</div>
                  <div className="method-info">
                    <h4>Credit / Debit Card</h4>
                    <p>Deposit funds instantly</p>
                  </div>
                </div>
                <div className="method-input-group">
                  <label>Deposit Amount</label>
                  <input 
                    type="number" 
                    placeholder="$ 0"
                    value={cardAmount}
                    onChange={(e) => setCardAmount(e.target.value)}
                    className="method-input"
                    min={paymentMethods.card.min}
                    max={paymentMethods.card.max}
                  />
                  <div className="quick-amounts">
                    {quickAmounts.map(amt => (
                      <button 
                        key={amt} 
                        className="quick-amount-btn"
                        onClick={() => setCardAmount(amt.toString())}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="method-limits">
                  <span>Min: ${paymentMethods.card.min}</span>
                  <span>Max: ${paymentMethods.card.max.toLocaleString()}</span>
                </div>
                <div className="method-fee">{paymentMethods.card.fee}% Fee • {paymentMethods.card.time}</div>
                <button className="deposit-btn-method" onClick={() => handleFiatDeposit('Credit/Debit Card', cardAmount, 'card')}>
                  <span>Deposit</span>
                </button>
              </div>

              <div className="fiat-method-card">
                <div className="method-header">
                  <div className="method-icon-large">🏦</div>
                  <div className="method-info">
                    <h4>Bank Transfer</h4>
                    <p>Transfer via your bank account</p>
                  </div>
                </div>
                <div className="method-input-group">
                  <label>Deposit Amount</label>
                  <input 
                    type="number" 
                    placeholder="$ 0"
                    value={bankAmount}
                    onChange={(e) => setBankAmount(e.target.value)}
                    className="method-input"
                    min={paymentMethods.bank.min}
                    max={paymentMethods.bank.max}
                  />
                  <div className="quick-amounts">
                    {quickAmounts.map(amt => (
                      <button 
                        key={amt} 
                        className="quick-amount-btn"
                        onClick={() => setBankAmount(amt.toString())}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="method-limits">
                  <span>Min: ${paymentMethods.bank.min}</span>
                  <span>Max: ${paymentMethods.bank.max.toLocaleString()}</span>
                </div>
                <div className="method-fee">{paymentMethods.bank.fee}% Fee • {paymentMethods.bank.time}</div>
                <button className="deposit-btn-method" onClick={() => handleFiatDeposit('Bank Transfer', bankAmount, 'bank')}>
                  <span>Deposit</span>
                </button>
              </div>

              <div className="fiat-method-card">
                <div className="method-header">
                  <div className="method-icon-large">👛</div>
                  <div className="method-info">
                    <h4>E-Wallets</h4>
                    <p>Use Skrill, Neteller & more</p>
                  </div>
                </div>
                <div className="method-input-group">
                  <label>Deposit Amount</label>
                  <input 
                    type="number" 
                    placeholder="$ 0"
                    value={ewalletAmount}
                    onChange={(e) => setEwalletAmount(e.target.value)}
                    className="method-input"
                    min={paymentMethods.ewallet.min}
                    max={paymentMethods.ewallet.max}
                  />
                  <div className="quick-amounts">
                    {quickAmounts.map(amt => (
                      <button 
                        key={amt} 
                        className="quick-amount-btn"
                        onClick={() => setEwalletAmount(amt.toString())}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="method-limits">
                  <span>Min: ${paymentMethods.ewallet.min}</span>
                  <span>Max: ${paymentMethods.ewallet.max.toLocaleString()}</span>
                </div>
                <div className="method-fee">{paymentMethods.ewallet.fee}% Fee • {paymentMethods.ewallet.time}</div>
                <button className="deposit-btn-method" onClick={() => handleFiatDeposit('E-Wallets', ewalletAmount, 'ewallet')}>
                  <span>Deposit</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="deposit-history-section">
        <h3 className="section-title-new">Deposit History</h3>
        <div className="history-table">
          <div className="history-header">
            <div>Date</div>
            <div>Method</div>
            <div>Currency</div>
            <div>Amount</div>
            <div>Status</div>
            <div>Transaction ID</div>
          </div>
          <div className="history-row">
            <div>2024-03-10 14:32</div>
            <div>Credit Card</div>
            <div>USD</div>
            <div>$500.00</div>
            <div><span className="status-badge completed">Completed</span></div>
            <div className="tx-id">TXN-8F3A9B2C</div>
          </div>
          <div className="history-row">
            <div>2024-03-08 09:15</div>
            <div>Bank Transfer</div>
            <div>USD</div>
            <div>$2,500.00</div>
            <div><span className="status-badge completed">Completed</span></div>
            <div className="tx-id">TXN-7E2D8A1F</div>
          </div>
          <div className="history-row">
            <div>2024-03-05 16:48</div>
            <div>E-Wallet</div>
            <div>USD</div>
            <div>$150.00</div>
            <div><span className="status-badge pending">Pending</span></div>
            <div className="tx-id">TXN-6C1B7D9E</div>
          </div>
        </div>
      </div>

      <div className="help-section">
        <h3 className="help-title">Need Help?</h3>
        <p className="help-text">Visit our <a href="#" className="help-link">Help Center</a> or contact our support team if you need assistance with deposits.</p>
        <button className="contact-support-btn" onClick={handleContactSupport}>Contact Support</button>
      </div>
    </div>
  );
};
