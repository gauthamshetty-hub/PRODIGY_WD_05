
// Select Elements

const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const temperature = document.getElementById("temperature");

const cityName = document.getElementById("cityName");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const weatherIcon = document.getElementById("weatherIcon");


// Fetch Weather

async function getWeather(city){

    try{

        const response =
        await fetch(`https://wttr.in/${city}?format=j1`);

        const data = await response.json();

        // Current Weather

        const current = data.current_condition[0];

        // Update UI

        temperature.innerHTML =
        `${current.temp_C}°C`;

        cityName.innerHTML = city;

        description.innerHTML =
        current.weatherDesc[0].value;

        humidity.innerHTML =
        `Humidity: ${current.humidity}%`;

        wind.innerHTML =
        `Wind: ${current.windspeedKmph} km/h`;

        // Weather Icon

        weatherIcon.src =
        current.weatherIconUrl[0].value;

    }

    catch(error){

        alert("City not found!");

        console.log(error);

    }

}


// Search Button

searchBtn.addEventListener("click", function(){

    const city = cityInput.value.trim();

    if(city !== ""){

        getWeather(city);

    }

});