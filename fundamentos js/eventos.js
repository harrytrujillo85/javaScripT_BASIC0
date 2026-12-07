/* Eventos 
Los eventos mas comunes son: click, mouseover, mouseout, keydown keyun, change, submit, load, unload, focus, blur, etc.

Los eventos son acciones que ocurren en le navegador, como hacer clic en un boton, mover el mouse sobre un elemento, presionar una tecla, 
cambiar el valor de un campo de formulario, enviar un formulario, cargar una pagina, etc
*/

// Agregar un evento escuchar al precionar el boton con id boton1
let boton = document.getElementById("boton1");
boton.addEventListener("Click", function() {
  alert("¡Haz hecho clic en el boton!")

});

// Agregar un evento escuchat el precionar el boton con id boton2
let botonAzul = document.getElementById("boton2");
function MostrarMensaje () {
  alert("¡Haz precionado en boton azul!")

};
botonAzul.addEventListener("Click", MostrarMensaje)

// Agregar un evento escuchar al pasar el mouse sobre el titulo con id titulo
let PasarEncima = document.getElementById("titulo");
function MostrarEncima () {
  alert("¡Haz pasado en el mouse por el titilo!")

};
PasarEncima.addEventListener("mouseover", MostrarEncima)

