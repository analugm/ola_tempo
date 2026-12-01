
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

// 1. Encontrar os elementos do HTML

const button = document.getElementById("search-button");
const input = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const locationInfo = document.getElementById("location-info");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weather-description");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const loadingMessage = document.getElementById("loading-message");

// 2. Criar o evento do botão

button.addEventListener("click", async function() {

  const city = input.value.trim();

  if (city === "") {
    alert("Por favor, digite uma cidade!");
    return;
  }

  loadingMessage.textContent = "⏳ Buscando informações do clima...";

  try {

    // 3. Buscar as coordenadas da cidade

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erro ao buscar a cidade");
    }

    const data = await response.json();

    // 4. Verificar se a cidade foi encontrada

    if (!data.results || data.results.length === 0) {
      alert("Cidade não encontrada!");
      return;
    }

    // 5. Guardar as informações da cidade

    const location = data.results[0];

    cityName.textContent = location.name;

    locationInfo.textContent =
      "Latitude: " + location.latitude +
      " | Longitude: " + location.longitude;

    // 6. Consultar a API meteorológica

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,apparent_temperature,relative_humidity_2m&timezone=auto`;

    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error("Erro ao consultar o clima");
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current) {
      throw new Error("Dados meteorológicos indisponíveis");
    }

    // 7. Mostrar a temperatura

    temperature.textContent =
      weatherData.current.temperature_2m + "°C";

    // 8. Mostrar a sensação térmica

    feelsLike.textContent =
      weatherData.current.apparent_temperature + "°C";

    // 9. Mostrar a umidade do ar

    humidity.textContent =
      weatherData.current.relative_humidity_2m + "%";

    // 10. Identificar a condição climática

    const weatherCode = weatherData.current.weather_code;

    const conditions = {
      0: "☀️ Céu limpo",
      1: "🌤️ Predominantemente limpo",
      2: "⛅ Parcialmente nublado",
      3: "☁️ Nublado",
      45: "🌫️ Neblina",
      48: "🌫️ Neblina com geada",
      51: "🌦️ Chuvisco leve",
      53: "🌦️ Chuvisco moderado",
      55: "🌧️ Chuvisco intenso",
      61: "🌧️ Chuva leve",
      63: "🌧️ Chuva moderada",
      65: "🌧️ Chuva forte",
      71: "🌨️ Neve leve",
      73: "🌨️ Neve moderada",
      75: "❄️ Neve forte",
      80: "🌦️ Pancadas de chuva",
      81: "🌧️ Pancadas moderadas",
      82: "⛈️ Pancadas fortes",
      95: "⛈️ Tempestade",
      96: "⛈️ Tempestade com granizo",
      99: "⛈️ Tempestade forte com granizo"
    };

    weatherDescription.textContent =
      conditions[weatherCode] || "Condição climática variável";

  } catch (error) {

    // 11. Tratar possíveis erros

    alert("Não foi possível consultar o clima. Tente novamente.");

    console.error(error);

  } finally {

    // 12. Esconder a mensagem de carregamento

    loadingMessage.textContent = "";

  }

});

// Verificar se o Three.js está carregado

console.log(THREE);
console.log("Three.js funcionando!");
