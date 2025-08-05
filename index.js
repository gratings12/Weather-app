const apiKey = "adb1be562ac21d52bb109ba004d3208c";
let unit = "imperial";
const apiUrl = () => `https://api.openweathermap.org/data/2.5/weather?units=${unit}&q=`;

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const unitToggle = document.querySelector("#unitToggle");
const toggleLabel = document.querySelector(".toggle-label");

async function checkWeather(city) {
    const response = await fetch(apiUrl() + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + (unit === "metric" ? "°C" : "°F");
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + (unit === "metric" ? " km/h" : " mph");
    document.querySelector(".world").innerHTML = data.sys.country;

    if(data.weather[0].main == "Clear") {
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png";
    }
    else if(data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Snow") {
        weatherIcon.src = "images/snow.png";
    }

    document.querySelector(".weather").style.display = "block";
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

unitToggle.addEventListener("change", () => {
  unit = unitToggle.checked ? "imperial" : "metric";
  toggleLabel.textContent = unit === "imperial" ? "°F" : "°C";
  if (searchBox.value.trim()) {
    checkWeather(searchBox.value);
  }
});
