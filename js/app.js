"use strict"

const container = document.querySelector('.container')
const cards = []
let h3 = document.querySelector('h3')
let time = document.querySelector('.time')
let modal = document.querySelector('.modal')
let btn = document.querySelector('.btn')
let input1 = document.querySelector('.input1')

let times = 15
let score = 0
const cardLength = 16

let previouseShownCard = undefined

let icons = [
    "fa-book",
    "fa-trash",
    "fa-pen",
    "fa-phone",
    "fa-home",
    "fa-moon",
    "fa-sun",
    "fa-earth",
]

// copy the icons :)

icons.push(...icons)


//<div class="front">
//    <i class="fa-solid ${icons[i]}"></i>
// </div>
//<div class="back">
//    <small>Click me</small>
//</div>


for (let i = 0; i < cardLength; i++) {
    let cartElement = document.createElement('div')
    cartElement.classList.add('card')
    cartElement.innerHTML += `
        <div class="front">
            <i class="fa-solid ${icons[i]}"></i>
        </div>
        <div class="back">
        <small>Click me</small>
        </div>
    `
    container.append(cartElement)
    cartElement.addEventListener('click', () => {
        if (!cartElement.classList.contains('show')) {
            cartElement.classList.add('show')
        } else (
            score.click()
        )




        console.log(cartElement[i]);

        if (!cartElement.classList.contains('show')) {
            cartElement.classList.add('show')
        }



        if (previouseShownCard == undefined) {
            previouseShownCard = cartElement
        } else {
            let firstClick = previouseShownCard.querySelector('i').classList[1]
            let secondClick = cartElement.querySelector('i').classList[1]



            if (firstClick !== secondClick) {
                let temp = previouseShownCard

                setTimeout(() => {
                    temp.classList.remove('show')
                    cartElement.classList.remove('show')
                }, 1000);
            } else {
                score++
                h3.innerHTML = `Score: ${score}`
            }
            previouseShownCard = undefined

        }
    })
}
function randomBoxes() {
    for (let i = 0; i < 100; i++) {
        let index1 = Math.floor(Math.random() * icons.length)
        let index2 = Math.floor(Math.random() * icons.length)
        let tamp = icons[index1]
        icons[index1] = icons[index2]
        icons[index2] = tamp
        console.log(icons[index1] && icons[index2]);
    }
}
randomBoxes()

btn.addEventListener('click', () => {
    modal.classList.remove('flex')
    document.body.classList.remove('dark')
    cartElement.classList.add('show')
    randomBoxes()
    time()
    setInterval(() => {
        if (times > 0) {
            times--
            time.innerHTML = `Time: ${times}`
        }
        alert(9)

    }, 1000);
    if (times == 0) {
        modal.classList.add('flex')
        document.body.classList.add('dark')
        input1.textContent = `Your score: ${score}`
    }

})
setInterval(() => {
    if (times > 0) {
        times--
        time.innerHTML = `Time: ${times}`
    }
}, 1000);

