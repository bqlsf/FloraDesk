
let cityname = document.getElementById("cityname")
let temperature = document.getElementById("temperature")
let wind = document.getElementById("wind")
let rain = document.getElementById("rain")
let city = []
let liste =[]


function fetchnamecity(name) {

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=1&language=en&format=json`)
        .then(reponse => {
            return reponse.json();
        })
        .then(data => data.results)
        .then(result => {
            city = result
            fetchmeteo(city[0].latitude, city[0].longitude)

        })
}


function fetchmeteo(latitude, longitude) {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,rain,wind_speed_10m&forecast_days=1`)
        .then(reponse => reponse.json())
        .then(data => {
            list = data.current
            temperature.textContent = `${list.temperature_2m} °C`
            wind.textContent = `${list.wind_speed_10m} km/h`
            rain.textContent = `${liste.rain} mm`
            console.log(list)
        })


}

cityname.addEventListener("input", name => {
    let value = name.target.value;
    fetchnamecity(value)

})