const  apiKey = "0d1e6431a35a0156679c8eb6ef7baa4e"
const apiURL = "https://api.openweathermap.org/data/2.5/weather?&units=metric"
const searchBtn = document.querySelector("button")
const searchInp = document.querySelector("input")
const weatherIcon = document.querySelector(".weather-icon")
const errorMsg = document.querySelector(".error")
const weathercol = document.querySelector(".weather")

async function checkWeather(city){
     const response = await fetch(apiURL+ `&q=${city}` + `&appid=${apiKey}`)
      let data = await response.json();
  console.log(data.message)
 
if(data.message == "city not found"){
  errorMsg.style.display = "block";
  weathercol.style.display = "none"
}
else{
    weathercol.style.display = "block"
    errorMsg.style.display = "none";
      document.querySelector(".temp").textContent =Math.floor(data.main.temp) + "°C"
      document.querySelector(".city").textContent = data.name
      document.querySelector(".wind").textContent = data.wind.speed + " km/h"
      document.querySelector(".humidity").textContent = data.main.humidity + "%"
      if(data.weather[0].main == "Clear"){
        weatherIcon.src="images/clear.png"
      }
      else if(data.weather[0].main == "Clouds"){
        weatherIcon.src="images/clouds.png"
      }
      else if(data.weather[0].main == "Rain"){
        weatherIcon.src="images/rain.png"
      }
      else if(data.weather[0].main == "Mist"){
        weatherIcon.src="images/mist.png"
      }
      else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src="images/drizzele.png"
      }
    }
    
}


searchBtn.addEventListener("click", ()=>{
    const cityName = searchInp.value
    checkWeather(cityName)
})
