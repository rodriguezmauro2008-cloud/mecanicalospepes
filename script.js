
const toggle=document.getElementById("menu-toggle");
const menu=document.getElementById("menu");
if(toggle) {
    toggle.addEventListener(click,()=>{
        menu.classList.toggle("active");
    });
}

function alerta() {
    alert("gracias por visitar mecanica los pepes!");
}

const form=document.querySelector("form");
if (form){
    form.addEventListener("submit",(e)=>{
        e.preventDefault();
        const email=form.querySelector('input[type="email"]').value;
        if (!email){
            alert("por favor, ingrese un email valido");
            return;
        }
        alert("mensaje enviado correctamente (simulado)");
        form.reset();
    });
}