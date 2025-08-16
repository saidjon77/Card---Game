"use strict"

let container = document.querySelector('.container')

let fastAPI = async () => {
    let request = await fetch(`https://picsum.photos/v2/list`)
    let data = await request.json()
    console.log(data);

    requestFunction(data)
}   
fastAPI()
function requestFunction(data) {
    data.forEach(item => {
        console.log(item);
        let image = document.createElement('div')
        image.classList.add('image')
        image.innerHTML = `
            <div class="img">
                <img src="${item.download_url}" alt="">
            </div>
            <h3>${item.author}</h3>
        `
        container.appendChild(image)
    });
}