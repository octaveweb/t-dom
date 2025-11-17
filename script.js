let main = document.querySelector("main");
let btn = document.querySelector(".btn")




btn.addEventListener("click", () => {

    let hw = 80;
    let div = document.createElement('div');

    let tex = ["paper", "note", "task", "Todo", "List"];
    let l = Math.floor(Math.random() * tex.length);

    let x = Math.floor(Math.random() * 80)
    let y = Math.floor(Math.random() * 80)
    let rotate = Math.floor(Math.random() * 360)


    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)
    let brightness = (r * 299 + g * 587 + b * 114) / 1000

    if (brightness > 128) {
        console.log("Light Color")
    } else {
        console.log("Dark Color")
        div.style.color = "#fff"
    }

    div.innerText = tex[l];

    div.classList = "box";
    div.style.height = `${hw}px`
    div.style.width = `${hw}px`
    div.style.position = `absolute`;
    div.style.top = x + `%`;
    div.style.left = y + `%`;
    div.style.rotate = rotate + `deg`;

    div.style.backgroundColor = `rgba(${r},${g},${b},100%)`;


    main.appendChild(div)

})