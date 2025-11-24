let weatherApp = document.querySelector('.weather-app')

function renderCity(data){
    weatherApp.innerHTML = ''
    let weatherCard = document.createElement('div')
    weatherCard.classList.add('weather-card')

    let info = document.createElement('div')
    info.classList.add('info')

    let weatherIcon = document.createElement('div')
    weatherIcon.classList.add('weather-icon')

    let temp = Math.round(data.main.temp)
    let iconSrc = cityGradus(temp)
    weatherIcon.innerHTML = `<img src=" ${iconSrc}"/>` 

    let cityName = `<h2> ${data.name} </h2>`
    let temeratura = `<p class="temperatura"> ${temp} °С </p>`
    let description = `<p class="description"> ${data.weather[0].description} </p>`
    let speed = ` <p class="speed"> ${data.wind.speed} km/h </p>`

    info.innerHTML = cityName + temeratura + description + speed
    weatherCard.append(info, weatherIcon)
    weatherApp.append(weatherCard)
}
