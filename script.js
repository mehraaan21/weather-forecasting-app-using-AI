const apiKey = "731449e03c5c38acf93ba3ca0972879c"; // <-- Replace with your actual OpenWeatherMap API key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const searchBox = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.getElementById("weatherIcon");

async function checkWeather(city) {
  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if (!response.ok) {
      alert("City not found!");
      return;
    }
    const data = await response.json();

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = (data.wind.speed * 3.6).toFixed(2) + " km/h"; // Convert m/s to km/h

    // Change weather icon
    const weatherType = data.weather[0].main;
    if (weatherType === "Clouds") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
    } else if (weatherType === "Clear") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    } else if (weatherType === "Rain") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
    } else if (weatherType === "Drizzle") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163655.png";
    } else if (weatherType === "Mist") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
    } else {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    }

  } catch (error) {
    alert("Error fetching weather!");
    console.error(error);
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
