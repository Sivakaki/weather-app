# Weather App 

A simple weather application built using **HTML**, **CSS**, and **JavaScript** that fetches real-time weather data from the Open-Meteo API.

## Features

* Search weather by city name
* Displays:

  * City Name
  * Current Time
  * Temperature
  * Wind Speed
* Supports search via:

  * Button Click
  * Enter Key Press
* Responsive design
* Modern dark-themed UI

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Open-Meteo Geocoding API
* Open-Meteo Weather Forecast API

## Project Structure

```text
weather-app/
│
├── index.html
├── style.css
├── main.js
└── README.md
```

## How It Works

### Step 1: Get Location Coordinates

The application first sends a request to the Open-Meteo Geocoding API using the city entered by the user.

```javascript
https://geocoding-api.open-meteo.com/v1/search
```

This returns the latitude and longitude of the city.

### Step 2: Fetch Weather Data

Using the latitude and longitude, the application requests weather information from the Open-Meteo Forecast API.

```javascript
https://api.open-meteo.com/v1/forecast
```

### Step 3: Display Results

The application displays:

* City Name
* Current Time
* Temperature
* Wind Speed

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
```

2. Navigate to the project folder

```bash
cd weather-app
```

3. Open `index.html` in your browser.

No additional dependencies are required.

## Usage

1. Enter a city name.
2. Click **Get Weather** or press **Enter**.
3. View the weather information displayed on the screen.

## Future Improvements

* Weather icons
* Humidity information
* Pressure information
* Sunrise and sunset times
* 7-day forecast
* Temperature unit conversion (°C / °F)
* Geolocation support

## Screenshots

Add screenshots of your application here.

## API Reference

Open-Meteo APIs:

* Geocoding API
* Weather Forecast API

## License

This project is open source and available under the MIT License.

## Author

Created by Siva.
