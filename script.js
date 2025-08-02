const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '3df22497b0mshd8bf17eeab5d05ap19e72bjsnc270d1b8d43f',
		'x-rapidapi-host': 'weather-api138.p.rapidapi.com'
	}
};
const getWeather=(city)=>{
    cityName.innnerHTML = city
    fetch('https://weather-api138.p.rapidapi.com/weather?city_name=' + city, options)
    .then(response => response.json())
    .then((response) => {

        console.log(response)

        feels_like.innerHTML = ((response.main.feels_like)-273).toFixed(2)
        grnd_level.innerHTML = response.main.grnd_level
        humidity.innerHTML = response.main.humidity
        pressure.innerHTML = response.main.pressure
        sea_level.innerHTML = response.main.sea_level
        temp.innerHTML = ((response.main.temp)-273).toFixed(2)
        temp2.innerHTML = ((response.main.temp)-273).toFixed(2)
        // temp_max.innerHTML = ((response.main.temp_max)-273).toFixed(2)
        // temp_min.innerHTML = ((response.main.temp_min)-273).toFixed(2)
        all.innerHTML = response.clouds.all
        speed.innerHTML = (response.wind.speed*3.6).toFixed(2)
    })
    .catch(err => console.error(err));
}
submit.addEventListener("click", (e)=>{
    e.preventDefault()
    getWeather(city.value)
})
getWeather("Delhi")

// const url = 'https://weather-api138.p.rapidapi.com/weather?city_name=Delhi';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '3df22497b0mshd8bf17eeab5d05ap19e72bjsnc270d1b8d43f',
// 		'x-rapidapi-host': 'weather-api138.p.rapidapi.com'
// 	}
// };
//  fetch(url, options)
// 	.then(response => response.json())
//     .then(response => console.log(response))
// 	.catch(err => console.error(err));
