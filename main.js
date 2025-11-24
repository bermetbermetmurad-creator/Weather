let apiKey = "f6c633486cde5a1e7dd29e8fa552bb83"   // ключ  
let url = "https://api.openweathermap.org/data/2.5/weather"   // беккенд даный сылкасы 

async function cityData(city) {
    try {
        const res = await fetch(`${url}?q=${city}&units=metric&lang=en&appid=${apiKey}`)
        if (!res.ok) {
            alert('город не найден')
        }
        const data = await res.json()
        return data
    } catch (error) {
        console.error('Ошибка при получении данных:', error)
    }
}


// try, catch бул ошибканы кармайт кодту дальше улантат 

function cityGradus(gradus){  // беккендеги малыматтардын (шарлардын) градусу
    if(gradus <= 0 ){
        return './img/snow.svg'
    }
    else if( gradus < 15 && gradus <= 30 ){
        return './img/rain.svg'
    }
    else{
        return './img/sunny.svg'
    }
}