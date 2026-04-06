# PerfCluster - Real-time System Performance Monitor

A comprehensive real-time system performance monitoring application built with Socket.IO, React, and Node.js clustering. Monitor multiple machines' CPU, memory, and system metrics through a beautiful web dashboard.

## 🚀 Features

- **Real-time Performance Monitoring**: Live CPU, memory, and system metrics updates every second
- **Multi-machine Support**: Monitor multiple connected machines simultaneously
- **Clustered Architecture**: Scalable Node.js server with multi-process support
- **Beautiful Dashboard**: Responsive React interface with animated charts
- **Secure Authentication**: Token-based client authentication
- **Connection Status**: Real-time online/offline status tracking
- **Canvas Visualizations**: Animated circular progress indicators

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Node Client   │    │   React Client  │    │   Server        │
│                 │    │                 │    │                 │
│ • CPU Monitor   │◄──►│ • Dashboard     │◄──►│ • Socket.IO     │
│ • Memory Stats  │    │ • Real-time UI  │    │ • Clustering    │
│ • System Info   │    │ • Bootstrap     │    │ • Auth Layer    │
│ • Socket.IO     │    │ • Canvas Charts │    │ • Data Forward  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Modern web browser

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/vasylpryimakdev/system-monitor-hub.git
cd project-react-socketio
```

### 2. Install dependencies

#### Server

```bash
cd server
npm install
```

#### Node Client

```bash
cd nodeClient
npm install
```

#### React Client

```bash
cd react-client
npm install
```

## 🚀 Running the Application

### 1. Start the Server

```bash
cd server
npm start
```

The server will start on `http://localhost:3000` with clustering support.

### 2. Start the Node Client

```bash
cd nodeClient
node index.js
```

The client will connect to the server and start sending performance data.

### 3. Start the React Dashboard

```bash
cd react-client
npm start
```

The dashboard will open on `http://localhost:3001`.

## 🔧 Configuration

### Authentication Tokens

- **Node Client Token**: `node token`
- **React Client Token**: `react token`

### Server Configuration

- **Port**: 3000 (configurable in `server/server.js`)
- **CORS Origin**: `http://localhost:3001` (React client)
- **Clustering**: Automatically uses all available CPU cores

## 📊 Features Details

### Performance Metrics

- **CPU Usage**: Real-time CPU load percentage
- **Memory Usage**: Total, free, used memory with percentage
- **System Info**: OS type, uptime, CPU model, cores, speed
- **Unique Identification**: MAC address-based machine identification

### Dashboard Components

- **Widget Cards**: Individual machine performance cards
- **CPU Visualization**: Animated circular progress indicators
- **Memory Display**: Color-coded memory usage charts
- **System Information**: Detailed hardware and OS information
- **Connection Status**: Real-time online/offline indicators

### Socket.IO Events

- **perfData**: Performance data transmission (Node → Server → React)
- **connectedOrNot**: Connection status updates
- **welcome**: Server welcome message
- **testConnection**: Connection testing
- **welcomeButton**: UI interaction events

## 🎨 UI Components

### Performance Widgets

- **CPU Widget**: Circular progress chart with color-coded load levels
  - Green: < 20% load
  - Blue: 20-40% load
  - Yellow: 40-60% load
  - Red: > 60% load
- **Memory Widget**: Memory usage visualization
- **Info Widget**: System specifications and status

### Responsive Design

- Bootstrap 5.3 for responsive layout
- Grid system for multi-machine display
- Mobile-friendly interface

## 🔒 Security

- Token-based authentication for client connections
- CORS configuration for cross-origin requests
- Room-based client separation (`nodeClient`, `reactClient`)
- Automatic disconnection for invalid tokens

## 🧪 Testing

### Connection Testing

Use the built-in testing components:

```javascript
// Test connection functionality
import TestApp from "./connectionTesting/TestApp";
```

### Manual Testing

1. Start all three components
2. Open browser to React dashboard
3. Verify real-time data updates
4. Test connection/disconnection scenarios

## 📁 Project Structure

```
project-react-socketio/
├── server/
│   ├── server.js              # Main clustered server
│   ├── socketMain.js          # Socket.IO event handlers
│   ├── clusterTest.js         # Clustering test utility
│   └── package.json
├── nodeClient/
│   ├── index.js               # Performance monitoring client
│   └── package.json
├── react-client/
│   ├── src/
│   │   ├── components/
│   │   ├── perfDataComponents/ # Performance UI components
│   │   ├── utilities/         # Socket connection & utilities
│   │   └── connectionTesting/ # Testing components
│   ├── public/
│   └── package.json
└── README.md
```

## 🚀 Deployment

### Production Considerations

- Use PM2 for Node.js process management
- Configure reverse proxy (nginx/Apache)
- Set up SSL certificates
- Configure environment variables
- Scale server instances as needed

### Environment Variables

```bash
# Server
PORT=3000
NODE_ENV=production

# React Client
REACT_APP_SERVER_URL=http://your-server.com:3000
```

## 🐛 Troubleshooting

### Common Issues

**Port Conflicts**

- Ensure ports 3000 and 3001 are available
- Modify ports in configuration files if needed

**Connection Issues**

- Verify server is running before starting clients
- Check firewall settings
- Ensure correct authentication tokens

**Performance Issues**

- Monitor server resource usage
- Adjust clustering configuration
- Optimize update intervals