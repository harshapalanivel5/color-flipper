let body = document.getElementsByTagName("body")[0]

function color(){
    body.style.background 
}

function color1(){
    const c1 = Math.round(Math.random() * 255)
    const c2 = Math.round(Math.random() * 255)
    const c3 = Math.round(Math.random() * 255)
    

    const color =`rgb(${c1},${c2},${c3})`
    body.style.background = color;

}
color1()