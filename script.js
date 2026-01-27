// INPUTS & BUTTON
const inputBox = document.querySelector(".input-box");
const searchBtn = document.getElementById("searchBtn");

// WEATHER DISPLAY ELEMENTS
const weatherImg = document.querySelector(".weather-img");
const temperature = document.querySelector(".temperature");
const cityName = document.querySelector(".city");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

// SECTIONS
const weatherBody = document.querySelector(".weather-body");
const locationNotFound = document.querySelector(".location-not-found");

// HIDE ON LOAD
weatherBody.style.display = "none";
locationNotFound.style.display = "none";

// API
const apiKey = "36ac207bd990fae787cd1be752069627";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// MAIN FUNCTION
async function checkWeather(city) {
  if (!city) return;

  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

    if (!response.ok) {
      weatherBody.style.display = "none";
      locationNotFound.style.display = "block";
      return;
    }

    const data = await response.json();

    // SHOW WEATHER
    locationNotFound.style.display = "none";
    weatherBody.style.display = "block";

    temperature.innerText = Math.round(data.main.temp) + "°C";
    cityName.innerText = data.name;
    description.innerText = data.weather[0].description;
    humidity.innerText = data.main.humidity + "%";
    windSpeed.innerText = data.wind.speed + " km/h";

    // WEATHER ICON
    const weather = data.weather[0].main;

    if (weather === "Clouds") weatherImg.src = "images/clouds.png";
    else if (weather === "Clear") weatherImg.src = "images/clear.png";
    else if (weather === "Rain") weatherImg.src = "images/rain.png";
    else if (weather === "Drizzle") weatherImg.src = "images/drizzle.png";
    else if (weather === "Mist" || weather === "Haze")
      weatherImg.src = "images/mist.png";
    else if (weather === "Snow") weatherImg.src = "images/snow.png";
    else weatherImg.src = "images/clouds.png";

    inputBox.value = "";
  } catch (error) {
    alert("Network error");
    console.error(error);
  }
}

// SEARCH BUTTON
searchBtn.addEventListener("click", () => {
  checkWeather(inputBox.value.trim());
});

// ENTER KEY
inputBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkWeather(inputBox.value.trim());
  }
});
