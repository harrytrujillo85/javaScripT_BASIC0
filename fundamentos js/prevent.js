/*
Target preven Default
*/


let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
  alert(event.target);
  // event.target: Es el elemento que disparo el evento, en este cado el boton.

}
boton.addEventListener("Click", mostrarMensaje);
// El mensaje de alerta mostrara el elemenyo que disparo el evento, en este caso el boton.
// El mensaje mostrara algo como: [object HTMLButtonElement].

let div = document.getElementById("divBtn2");
function readMessage(e) {
  alert(e.currentTarget);
}
div.addEventListene("Click", readMessage);

let enlace = document.getElementById("link");
function blockLink (event) {
  event.preventDefault();
  alert("El enlace ha sido bloqueado. No se redirigira a google.");

}
enlace.addEventListener("Click", blockLink)