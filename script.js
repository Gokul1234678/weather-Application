var apikey = '6075c8ce917944bb08312946f4284609'
// var units="metric"
// https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric

var city = document.getElementById('location')
var search_btn = document.getElementById('search-icon')
var Weather_Icon = document.getElementById('Weather_Icon')
// var body = document.getElementsByTagName('body');

const weatherIconMap = {
  "01d": "01d",    // Clear sky (day)
  "01n": "01n",    // Clear sky (night)
  "02d": "02d",    // Few clouds (day)
  "02n": "02n",    // Few clouds (night)
  "03d": "03d",  // Scattered clouds (day)
  "03n": "03d",  // Scattered clouds (night)
  "04d": "03d",  // Broken clouds (day)
  "04n": "03d",  // Broken clouds (night)
  "09d": "10d",     // Shower rain (day)
  "09n": "09n",     // Shower rain (night)
  "10d": "10d",     // Rain (day)
  "10n": "10n",     // Rain (night)
  "11d": "11d",
  "11n": "11d",    //thaunder
  "13d": "13d",     // Snow (day)
  "13n": "13d",     // Snow (night)
  "50d": "50d",     // mist
  "50n": "50d",     // mist
};


async function getWeather(city_name) {

  // Clear previous data or error messages
  document.getElementById('error-message').innerHTML = '';

  document.getElementById('loader-container').style.display = 'flex'; // Show loader
  try {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${apikey}&units=metric`);
    const data = await response.json();

    // Hide the loader once data is retrieved
    document.getElementById('loader-container').style.display = 'none'; // Hide loader

    console.log(data);
    if (data.cod === '404') {
      throw new Error('City not found');
    }
    document.querySelector('.weather-info').style.display='block';
    // console.log(Math.round(data.main.temp));
    // console.log(data.name);
    // console.log(data.sys.country)
    // console.log(data.coord.lat);
    // console.log(data.coord.lon);

    // console.log(Math.round(data.main.humidity));
    // console.log(data.wind.speed);

    // console.log(data.weather[0].icon);

    document.getElementById('loader-container').style.display = 'flex'; // Show loader
    setWeatherIcon(data.weather[0].icon)
  


    document.getElementById('city').innerHTML = data.name;
    document.getElementById('temp').innerHTML = Math.round(data.main.temp) + "°C";
    document.getElementById('city').innerHTML = data.name+` (${data.sys.country})`;
    document.getElementById('latitude').innerHTML = data.coord.lat;
    document.getElementById('longitude').innerHTML = data.coord.lon;
    document.getElementById('humidity').innerHTML = Math.round(data.main.humidity) + "% Humidity";
    document.getElementById('wind-speed').innerHTML = data.wind.speed + " km/h Wind Speed";

    document.getElementById('loader-container').style.display = 'none'; // Hide loader


  }
  catch (error) {
    console.error('Error fetching weather data:', error);

    // Hide the loader in case of error
    document.getElementById('loader-container').style.display = 'none'; // Hide loader

    // Display error message to the user
    document.getElementById('error-message').innerHTML = error.message === 'City not found'
      ? 'City not found. Please enter a valid city name.'
      : 'Unable to retrieve weather data. Please try again.';

    document.querySelector('.weather-info').style.display='none';

  }
}

search_btn.addEventListener("click", () => {
  // console.log(city)
  if (city.value === "") {
    document.getElementById('error-message').innerHTML = 'Please fill city name.';
    return;
  }
  else {
    getWeather(city.value)
  }
});

function setWeatherIcon(icon_name) {
  console.log(icon_name)
  var tem = weatherIconMap[icon_name]
  console.log(tem)
  document.getElementById('loader-container').style.display = 'flex'; // Hide loader

  Weather_Icon.src = `assets/${tem}.png`;

  document.body.style.backgroundImage = `url(assets/${tem}back.jpg)`;
  document.getElementById('loader-container').style.display = 'none'; // Hide loader

}









