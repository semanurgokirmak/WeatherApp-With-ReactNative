import WEATHER_CONFIG from '../config/weatherConfig';

export const getWeatherData = async (city = 'Istanbul') => {
  try {
    if (!WEATHER_CONFIG.API_KEY || WEATHER_CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('API key yapılandırılmamış');
    }

    const url = `${WEATHER_CONFIG.BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_CONFIG.API_KEY}&units=${WEATHER_CONFIG.UNITS}&lang=${WEATHER_CONFIG.LANGUAGE}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Şehir bulunamadı: ${city}`);
      } else if (response.status === 401) {
        throw new Error('API key geçersiz');
      } else {
        throw new Error(`API hatası: ${response.status}`);
      }
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error('Hava durumu verisi alınırken hata:', error);
    throw error;
  }
};

export const getBackgroundColor = (weatherMain) => {
  switch (weatherMain?.toLowerCase()) {
    case 'clear':
      return '#87CEEB';
    case 'clouds':
      return '#708090';
    case 'rain':
    case 'drizzle':
      return '#4682B4';
    case 'thunderstorm':
      return '#2F4F4F';
    case 'snow':
      return '#F0F8FF';
    case 'mist':
    case 'fog':
      return '#B0C4DE';
    default:
      return '#87CEEB';
  }
};

export const getWeatherEmoji = (weatherMain) => {
  switch (weatherMain?.toLowerCase()) {
    case 'clear':
      return '☀️';
    case 'clouds':
      return '☁️';
    case 'rain':
      return '🌧️';
    case 'drizzle':
      return '🌦️';
    case 'thunderstorm':
      return '⛈️';
    case 'snow':
      return '❄️';
    case 'mist':
    case 'fog':
      return '🌫️';
    default:
      return '☀️';
  }
};

export const convertWindSpeed = (speedInMs) => {
  return Math.round(speedInMs * 3.6);
};