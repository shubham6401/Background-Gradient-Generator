let button1=document.getElementById("button1");
let button2=document.getElementById("button2");
let text_area=document.querySelector(".input-box");
let main_container=document.querySelector(".main-container");


let gradient1=" #2de16d";
let gradient2="#9122c2";



const color=()=>{
    let value="0123456789abcdef";
    let gradient="#";
    

    let i=1;
    for(i=1;i<=6;i++){
        let random=Math.floor(Math.random()*16);
        gradient+=value[random];
    }
    return gradient;
}
// for left button
const changeColor_button1=()=>{
    gradient1=color();

    button1.innerHTML=gradient1;
    const gradient_color=`linear-gradient(to right, ${gradient1}, ${gradient2})`;
    text_area.innerHTML=`background-image: ${gradient_color};`;
    main_container.style.backgroundImage=gradient_color;

}
// for right button
const changeColor_button2=()=>{
    gradient2=color();
    button2.innerHTML=gradient2;
    const gradient_color=`linear-gradient(to right, ${gradient1}, ${gradient2})`;
    text_area.innerHTML=`background-image: ${gradient_color};`;
    main_container.style.backgroundImage=gradient_color;
    

}

const copyText=()=>{
    navigator.clipboard.writeText(text_area.innerHTML);
    alert("css copied...");
}

button1.addEventListener("click",changeColor_button1);
button2.addEventListener("click",changeColor_button2);
text_area.addEventListener("click",copyText);



