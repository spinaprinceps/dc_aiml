import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputType, setInputType] = useState('text');
  const [inputData, setInputData] = useState('');
  const [crc8Result, setCrc8Result] = useState(null);
  const [crc16Result, setCrc16Result] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:3001';

  const parseInput = () => {
    if (inputType === 'text') {
      return inputData;
    } else if (inputType === 'hex') {
      // Parse hex string like "48 65 6C 6C 6F" or "48656C6C6F"
      const hexString = inputData.replace(/\s+/g, '');
      const bytes = [];
      for (let i = 0; i < hexString.length; i += 2) {
        bytes.push(parseInt(hexString.substr(i, 2), 16));
      }
      return bytes;
    } else if (inputType === 'bytes') {
      // Parse byte array like "72,101,108,108,111"
      return inputData.split(',').map(b => parseInt(b.trim()));
    }
  };

  const calculateCRC8 = async () => {
    setLoading(true);
    setError('');
    setCrc8Result(null);

    try {
      const data = parseInput();
      const response = await fetch(`${API_URL}/crc8`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate CRC-8');
      }

      const result = await response.json();
      setCrc8Result(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateCRC16 = async () => {
    setLoading(true);
    setError('');
    setCrc16Result(null);

    try {
      const data = parseInput();
      const response = await fetch(`${API_URL}/crc16`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate CRC-16');
      }

      const result = await response.json();
      setCrc16Result(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateBoth = async () => {
    await calculateCRC8();
    await calculateCRC16();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>CRC Calculator</h1>
        <p>Calculate CRC-8 and CRC-16 checksums</p>
      </header>

      <div className="container">
        <div className="input-section">
          <h2>Input Data</h2>
          
          <div className="input-type-selector">
            <label>
              <input
                type="radio"
                value="text"
                checked={inputType === 'text'}
                onChange={(e) => setInputType(e.target.value)}
              />
              Text String
            </label>
            <label>
              <input
                type="radio"
                value="hex"
                checked={inputType === 'hex'}
                onChange={(e) => setInputType(e.target.value)}
              />
              Hex (e.g., 48 65 6C 6C 6F)
            </label>
            <label>
              <input
                type="radio"
                value="bytes"
                checked={inputType === 'bytes'}
                onChange={(e) => setInputType(e.target.value)}
              />
              Bytes (e.g., 72,101,108,108,111)
            </label>
          </div>

          <textarea
            placeholder={
              inputType === 'text' ? 'Enter text...' :
              inputType === 'hex' ? 'Enter hex values (e.g., 48 65 6C 6C 6F)...' :
              'Enter comma-separated bytes (e.g., 72,101,108,108,111)...'
            }
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            rows={5}
          />

          <div className="button-group">
            <button onClick={calculateCRC8} disabled={loading || !inputData}>
              Calculate CRC-8
            </button>
            <button onClick={calculateCRC16} disabled={loading || !inputData}>
              Calculate CRC-16
            </button>
            <button onClick={calculateBoth} disabled={loading || !inputData} className="primary">
              Calculate Both
            </button>
          </div>

          {error && <div className="error">{error}</div>}
        </div>

        <div className="results-section">
          {crc8Result && (
            <div className="result-card">
              <h2>CRC-8 Result</h2>
              <div className="result-item">
                <span className="label">Decimal:</span>
                <span className="value">{crc8Result.crc8}</span>
              </div>
              <div className="result-item">
                <span className="label">Hexadecimal:</span>
                <span className="value">{crc8Result.crc8Hex}</span>
              </div>
              <div className="result-item">
                <span className="label">Binary:</span>
                <span className="value">{crc8Result.crc8Binary}</span>
              </div>
            </div>
          )}

          {crc16Result && (
            <div className="result-card">
              <h2>CRC-16 Result</h2>
              <div className="result-item">
                <span className="label">Decimal:</span>
                <span className="value">{crc16Result.crc16}</span>
              </div>
              <div className="result-item">
                <span className="label">Hexadecimal:</span>
                <span className="value">{crc16Result.crc16Hex}</span>
              </div>
              <div className="result-item">
                <span className="label">Binary:</span>
                <span className="value">{crc16Result.crc16Binary}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer>
        <p>CRC-8 uses polynomial 0x07 | CRC-16 uses polynomial 0x8005 (CCITT)</p>
      </footer>
    </div>
  );
}

export default App;
