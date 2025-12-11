const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// CRC-8 calculation using polynomial 0x07 (x^8 + x^2 + x + 1)
function calculateCRC8(data) {
    let crc = 0x00;
    const polynomial = 0x07;
    
    for (let byte of data) {
        crc ^= byte;
        for (let i = 0; i < 8; i++) {
            if (crc & 0x80) {
                crc = (crc << 1) ^ polynomial;
            } else {
                crc = crc << 1;
            }
            crc &= 0xFF; // Keep it 8-bit
        }
    }
    
    return crc;
}

// CRC-16 calculation using polynomial 0x8005 (CCITT standard)
function calculateCRC16(data) {
    let crc = 0xFFFF;
    const polynomial = 0x8005;
    
    for (let byte of data) {
        crc ^= (byte << 8);
        for (let i = 0; i < 8; i++) {
            if (crc & 0x8000) {
                crc = (crc << 1) ^ polynomial;
            } else {
                crc = crc << 1;
            }
            crc &= 0xFFFF; // Keep it 16-bit
        }
    }
    
    return crc;
}

// Route: CRC-8
app.post('/crc8', (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data) {
            return res.status(400).json({ error: 'Data is required' });
        }
        
        // Convert input to byte array
        let bytes;
        if (typeof data === 'string') {
            // If string, convert to bytes
            bytes = Buffer.from(data, 'utf-8');
        } else if (Array.isArray(data)) {
            // If array of numbers, use directly
            bytes = data;
        } else {
            return res.status(400).json({ error: 'Invalid data format' });
        }
        
        const crc = calculateCRC8(bytes);
        
        res.json({
            input: data,
            crc8: crc,
            crc8Hex: '0x' + crc.toString(16).toUpperCase().padStart(2, '0'),
            crc8Binary: '0b' + crc.toString(2).padStart(8, '0')
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Route: CRC-16
app.post('/crc16', (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data) {
            return res.status(400).json({ error: 'Data is required' });
        }
        
        // Convert input to byte array
        let bytes;
        if (typeof data === 'string') {
            // If string, convert to bytes
            bytes = Buffer.from(data, 'utf-8');
        } else if (Array.isArray(data)) {
            // If array of numbers, use directly
            bytes = data;
        } else {
            return res.status(400).json({ error: 'Invalid data format' });
        }
        
        const crc = calculateCRC16(bytes);
        
        res.json({
            input: data,
            crc16: crc,
            crc16Hex: '0x' + crc.toString(16).toUpperCase().padStart(4, '0'),
            crc16Binary: '0b' + crc.toString(2).padStart(16, '0')
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'CRC Calculator API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
