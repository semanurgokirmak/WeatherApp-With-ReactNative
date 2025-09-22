# Weather App 🌤️

A simple weather application.

## Screenshots

<div align="center">
  <img src="./assets/screenshots/1.PNG" width="300" alt="Weather App Main Screen">
  <img src="./assets/screenshots/2.PNG" width="300" alt="Weather App Search Result">
</div>

## Installation and Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Key:**
   ```bash
   # Copy the example config file
   cp config/weatherConfig.example.js config/weatherConfig.js
   
   # Edit config/weatherConfig.js and add your OpenWeatherMap API key
   ```
   Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

3. **Start the app:**
   ```bash
   npx expo start
   ```

3. **Open the app:**
   - **Phone**: Scan QR code with Expo Go app
   - **Web**: Press `w` key
   - **Android**: Press `a` key
   - **iOS**: Press `i` key

## Features

- 🔍 City search
- 🌡️ Real-time weather data
- 💨 Wind and humidity information
- 🎨 Dynamic background based on weather

## API

Uses OpenWeatherMap API. API key can be configured in `config/weatherConfig.js` file.
