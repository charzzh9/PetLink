# PetLink - Smart Pet Health Management System

PetLink is an intelligent health monitoring and management application designed for pet owners. By integrating real-time health data synchronization and automated feeding management, it helps users provide comprehensive care for their pets.

## 🌟 Key Features

- **🏠 Smart Dashboard**: Real-time display of pet status, including body temperature, feeding frequency, and food/water storage levels.
- **🌡️ Health Monitoring**: 
  - Real-time health status synchronization (Healthy/Caution/Abnormal).
  - Automated health assessment logic based on veterinary standards.
  - Temperature reference standards and instant alerts for abnormal conditions.
- **🥣 Feeding Management**: 
  - Visual circular progress bars for food and water levels.
  - Automatic red alert when levels fall below 20%.
  - Manual feeding trigger support.
- **📅 Activity Records**: 
  - Detailed logs of every feeding and drinking event (time, type, and amount).
  - Automated daily statistics summary.
  - Calendar-based filtering and record management (Long-press to delete).
- **🔗 Hardware Integration**: 
  - Designed to interface with **M5Stack-based hardware** modules.
  - Seamless Bluetooth scanning and connection workflow.
  - Supports data transmission from various M5Stack sensors (currently in active development).

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) (Powered by [Expo](https://expo.dev/))
- **State Management**: React Context API (Global health data synchronization)
- **Navigation**: [React Navigation](https://reactnavigation.org/)
- **Icons**: [Lucide React Native](https://lucide.dev/)
- **UI Components**: 
  - `react-native-svg` (Custom circular progress indicators)
  - `react-native-calendars` (Health journey management)
- **Development Tool**: Trae IDE

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- [Expo Go](https://expo.dev/go) app installed on your mobile device (iOS/Android)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/YourUsername/PetLink.git
   cd PetLink
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the project:
   ```bash
   npx expo start
   ```

### Preview Methods
- **Local Network**: Scan the QR code in the terminal with Expo Go (ensure device and PC are on the same WiFi).
- **Remote Sharing (Tunnel)**: 
  ```bash
   npx expo start --tunnel
  ```
  (Generate a globally accessible link for remote collaborators)

## 📸 Screenshots

*(Add your app screenshots here)*

## 📄 License

This project is licensed under the [MIT License](LICENSE).
