async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "7a9605fbfd7b6362a363cfe09917237b"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weatherInfo").innerHTML = `<p style="color:red">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const weatherDiv = document.getElementById("weatherInfo");
  const temp = data.main.temp;
  const desc = data.weather[0].description;
  const city = data.name;

  weatherDiv.innerHTML = `
    <h2>${city}</h2>
    <p>${temp}°C</p>
    <p>${desc}</p>
  `;

  // Change background according to temperature & weather
  if (desc.includes("rain")) {
    document.body.className = "rainy";
  } else if (desc.includes("snow")) {
    document.body.className = "snowy";
  } else if (temp <= 10) {
    document.body.className = "cold";
  } else if (temp >= 30) {
    document.body.className = "hot";
  } else {
    document.body.className = "sunny";
  }
}
