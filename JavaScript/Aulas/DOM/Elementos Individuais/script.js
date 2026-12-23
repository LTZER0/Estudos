const quadrado = document.getElementById("quadrado")
const chao = document.getElementById("chao")
const botao = document.getElementById("botao")

function quadradopula() {
    if(quadrado.classList.contains("quadrado")) return

    quadrado.classList.add("quadrado")

    quadrado.addEventListener("animationend", () => {
        quadrado.classList.remove("quadrado")
    }, {once: true})
}

botao.addEventListener("click", quadradopula)