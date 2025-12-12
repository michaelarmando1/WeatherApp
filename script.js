const apiKey = "ccb293a8d499632cfb4562c34a9af3b0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?q=lagos";

async function checkWeather(){
    const response = await fetch(apiUrl + `&appid=${apiKey}` + `&units=metric`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";
}



checkWeather();