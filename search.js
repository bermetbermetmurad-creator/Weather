let input = document.querySelector('input')
let btn = document.querySelector('button')

async function searchCity(){
    let inputText = input.value
    if(!inputText){
        alert('введите название города')
    }
    else{
        let result = await cityData (inputText)
        renderCity(result)
    }
    input.value = ''
}

btn.addEventListener('click', searchCity)