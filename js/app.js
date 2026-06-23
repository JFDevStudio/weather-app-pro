// ==========================================================================
// CONTROLADOR DE INTERFAZ Y MANEJO DE EVENTOS (DOM)
// ==========================================================================

// 1. Captura de Elementos de Búsqueda
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

// 2. Captura de Contenedores de Estado (Tarjetas/Cargador)
const loadingSpinner = document.getElementById('loading-spinner');
const errorCard = document.getElementById('error-card');
const errorMessage = document.getElementById('error-message');
const weatherCard = document.getElementById('weather-card');

// 3. Captura de Campos de Datos del Clima
const cityName = document.getElementById('city-name');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const feelsLike = document.getElementById('feels-like');

// ==========================================================================
// ESCUCHADOR DE EVENTOS PRINCIPAL
// ==========================================================================
searchForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evitamos que la página se refresque al enviar el formulario

    const cityQuery = searchInput.value.trim();
    if (!cityQuery) return;

    // FASE DE INICIO: Preparamos la pantalla para la carga asíncrona
    showLoadingState();

    try {
        // Ejecutamos la petición asíncrona al módulo de weather.js
        const weatherData = await fetchWeatherData(cityQuery);
        
        // Si todo sale bien, inyectamos los datos recibidos en las etiquetas HTML
        updateWeatherUI(weatherData);

    } catch (error) {
        // Si el servidor falla o la ciudad no existe, mostramos el error personalizado
        showErrorState(error.message);
    }
});

// ==========================================================================
// FUNCIONES DE CONTROL DE ESTADO VISUAL
// ==========================================================================

/**
 * Enciende el spinner de carga y oculta los resultados anteriores y errores.
 */
function showLoadingState() {
    loadingSpinner.classList.remove('hidden');
    weatherCard.classList.add('hidden');
    errorCard.classList.add('hidden');
}

/**
 * Apaga el cargador, muestra la tarjeta del clima e inyecta la información fresca.
 */
function updateWeatherUI(data) {
    loadingSpinner.classList.add('hidden');
    
    // Inyección de textos y atributos
    cityName.textContent = `${data.name}, ${data.country}`;
    weatherIcon.setAttribute('src', data.iconUrl);
    weatherIcon.setAttribute('alt', `Clima en ${data.name}`);
    temperature.textContent = `${data.temp}°C`;
    weatherDescription.textContent = data.description;
    
    humidity.textContent = `${data.humidity}%`;
    windSpeed.textContent = `${data.windSpeed} km/h`;
    feelsLike.textContent = `${data.feelsLike}°C`;

    // Revelamos la tarjeta del clima con una transición suave
    weatherCard.classList.remove('hidden');
}

/**
 * Apaga el cargador y enciende el recuadro rojo con el mensaje de error exacto.
 */
function showErrorState(message) {
    loadingSpinner.classList.add('hidden');
    errorMessage.textContent = message;
    errorCard.classList.remove('hidden');
}