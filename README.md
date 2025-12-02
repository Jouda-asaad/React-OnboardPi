# OnBoardPi

OnBoardPi is a comprehensive dashboard application for Raspberry Pi, designed by [bgunson](https://github.com/bgunson) to interface with OBD-II vehicle diagnostics. It provides real-time data visualization, diagnostic trouble code (DTC) management, and system monitoring.

## Recent Updates: React Migration

The frontend has been completely migrated from Angular 12 to **React 18**, offering improved performance, a modern development experience, and a streamlined architecture.

### Key Changes

- **Framework**: React 18 with TypeScript.
- **Build Tool**: Vite for lightning-fast builds.
- **UI Library**: Material-UI (MUI) for a polished, responsive design.
- **State Management**: Zustand for simple and effective global state management.
- **Charts**: Recharts and react-gauge-component for dynamic data visualization.
- **Real-time**: ngx-socket-io -> socket.io-client

## Features

- **Dashboard**: Customizable grid layout with drag-and-drop widgets (Gauges, Numeric Displays, Real-time Curves).
- **Data Stream**: View all available OBD-II PIDs in real-time.
- **System Monitoring**: Monitor Raspberry Pi CPU, RAM, Disk, and Temperature.
- **Diagnostics**: Read and clear Diagnostic Trouble Codes (DTCs).
- **Maintenance Log**: Track vehicle maintenance records.
- **Responsive Design**: Works seamlessly on desktop and mobile devices.

## Running on Raspberry Pi

### Prerequisites
- Raspberry Pi (3B+ or 4 recommended)
- Docker and Docker Compose installed
- Node.js (for building the frontend locally)

### Installation Steps

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Jouda-asaad/React-OnboardPi.git
    cd onboardpi
    ```

2.  **Build the Frontend**
    The React frontend needs to be built before the Docker container serves it.
    ```bash
    cd web/client
    npm install
    npm run build
    ```
    *This command compiles the React application and outputs the static files to `../public`, which the Node.js server is configured to serve.*

3.  **Start the Application**
    Return to the root directory and start the services using Docker Compose.
    ```bash
    cd ../..
    docker-compose up -d --build
    ```

4.  **Access the Dashboard**
    Open a web browser and navigate to your Raspberry Pi's IP address:
    ```
    http://<raspberry-pi-ip>
    ```

## Architecture

- **Frontend**: React (Vite)
- **Backend**: Node.js (Express)
- **Database**: PostgreSQL (TimescaleDB)
- **OBD Service**: Python (interfaces with serial OBD-II adapter)
- **Communication**: Socket.IO for real-time bi-directional data transfer.

## Development

To run the frontend in development mode with hot-reloading:

1.  Navigate to `web/client`.
2.  Run `npm run dev`.
3.  Access the dev server at `http://localhost:5173`.

## Migrated Modules

### 1. Core Infrastructure

- **App Shell**: [App.tsx](web/client/src/App.tsx) and [Layout.tsx](web/client/src/components/Layout.tsx) implement the responsive sidenav and toolbar structure.
- **Routing**: Configured in [App.tsx](web/client/src/App.tsx) with lazy loading support.
- **Theme**: Custom MUI theme matching the original Angular Material dark/light modes.
- **Socket.IO**: [socket.ts](web/client/src/services/socket.ts) and [obd.service.ts](web/client/src/services/obd.service.ts) handle real-time bi-directional communication with the backend.

### 2. Dashboard
- **Grid Layout**: Implemented using `react-grid-layout` for drag-and-drop customization.
- **Widgets**:
  - [GaugeCard](): Displays real-time values using `react-gauge-component`.
  - [NumericCard](): Simple digital readout.
  - [CurveCard](): Real-time line charts using `Recharts`.
- **Customization**: Users can add, edit, and remove widgets via [CardForm]().

### 3. Data Stream
- **Vehicle Stream**: Tabular view of all available OBD-II PIDs with filtering.
- **System Stream**: Real-time monitoring of Raspberry Pi system metrics (CPU, RAM, Disk, Temp).

### 4. Diagnostics
- **DTCs**: View and clear Diagnostic Trouble Codes.
- **Freeze Frame**: Placeholder for freeze frame data viewing.

### 5. Realtime Curves
- **Multi-Series Chart**: Dynamic line chart allowing users to plot multiple OBD parameters simultaneously.

### 6. Maintenance
- **CRUD Operations**: Full Create, Read, Update, Delete functionality for maintenance records.
- **Data Persistence**: Interacts with the backend API.

### 7. Settings
- **Configuration**: Manage connection settings (Port, Protocol) and application preferences (Theme, Units).

## Verification Results

### Build Status

- **Command**: `npm run build`
- **Result**: Success
- **Output**: `../public` (Ready for backend integration)
- **Bundle Size**: Optimized with code splitting.

### Functionality Check

- [x] **Routing**: Navigation between all pages works correctly.
- [x] **Real-time Data**: OBD and System data streams are received and displayed.
- [x] **Dashboard**: Widgets can be added, moved, and resized.
- [x] **Theme**: Dark/Light mode switching works globally.
- [x] **Responsiveness**: Layout adapts to mobile and desktop screens.