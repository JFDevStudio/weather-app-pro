// ==========================================================================
// SERVICIO DE CONSULTA API (WEATHER ENDPOINT)
// ==========================================================================

// RECOMENDACIÓN: Reemplaza este texto por tu API Key real de OpenWeatherMap
const API_KEY = '97e8542dcd9c6aee49d66df43c008401';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Conecta con el servidor de OpenWeather para obtener el clima actual de una ciudad.
 * @param {string} city - Nombre de la ciudad a buscar
 * @returns {Promise<Object>} Datos limpios y listos del clima
 */
async function fetchWeatherData(city) {
    // Construimos la URL con los parámetros necesarios:
    // lang=es (Español), units=metric (Grados Celsius en vez de Fahrenheit)
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`;

    // Realizamos la petición asíncrona dentro de un bloque try/catch para controlar fallos de red
    try {
        const response = await fetch(url);

        // Si la respuesta no es un código 200-299 (ej: 404 si la ciudad no existe)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Ciudad no encontrada. Revisa la ortografía.');
            } else if (response.status === 401) {
                throw new Error('API Key inválida o desactivada. Verifica tu cuenta.');
            } else {
                throw new Error('Error inesperado en el servidor meteorológico.');
            }
        }

        // Si todo sale bien, transformamos los datos binarios recibidos en un objeto legible de JS
        const data = await response.json();

        // Mapeamos y retornamos un objeto limpio únicamente con lo que nuestro diseño necesita
        return {
            name: data.name,
            country: data.sys.country,
            temp: Math.round(data.main.temp), // Redondeamos los decimales para que se vea limpio (ej: 28°C)
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 3.6), // Convertimos de metros por segundo a km/h
            description: data.weather[0].description,
            iconUrl: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png` // URL del ícono oficial
        };

    } catch (error) {
        // Relanzamos el error para que sea capturado por la interfaz visual en app.js
        throw error;
    }
}
