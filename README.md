# CRC Calculator

A full-stack JavaScript application for calculating CRC-8 and CRC-16 checksums.

## Project Structure

- **backend/** - Express.js server with CRC calculation endpoints
- **frontend/** - React application for user interface

## Features

- Calculate CRC-8 checksums (using polynomial 0x07)
- Calculate CRC-16 checksums (using polynomial 0x8005 - CCITT standard)
- Support for multiple input formats:
  - Plain text strings
  - Hexadecimal values
  - Byte arrays
- Real-time calculation
- Results displayed in decimal, hexadecimal, and binary formats

## Installation

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Start the Backend Server

```bash
cd backend
npm start
```

The server will run on `http://localhost:3001`

### Start the Frontend

```bash
cd frontend
npm start
```

The React app will run on `http://localhost:3000`

## API Endpoints

### POST /crc8

Calculate CRC-8 checksum

**Request Body:**
```json
{
  "data": "Hello" // or [72, 101, 108, 108, 111]
}
```

**Response:**
```json
{
  "input": "Hello",
  "crc8": 193,
  "crc8Hex": "0xC1",
  "crc8Binary": "0b11000001"
}
```

### POST /crc16

Calculate CRC-16 checksum

**Request Body:**
```json
{
  "data": "Hello" // or [72, 101, 108, 108, 111]
}
```

**Response:**
```json
{
  "input": "Hello",
  "crc16": 15301,
  "crc16Hex": "0x3BB5",
  "crc16Binary": "0b0011101110110101"
}
```

## Usage Examples

1. **Text Input**: Enter "Hello" to calculate CRC for the string
2. **Hex Input**: Enter "48 65 6C 6C 6F" (hex representation of "Hello")
3. **Byte Array**: Enter "72,101,108,108,111" (decimal bytes)

## CRC Algorithms

- **CRC-8**: Uses polynomial 0x07 (x^8 + x^2 + x + 1)
- **CRC-16**: Uses polynomial 0x8005 (CCITT standard)

## Technologies Used

- **Backend**: Express.js, Node.js
- **Frontend**: React
- **Styling**: CSS3 with gradient backgrounds
- **Communication**: REST API with fetch

## Development

The application uses:
- CORS enabled for cross-origin requests
- JSON body parsing
- Error handling for invalid inputs
- Responsive design for mobile and desktop
