/*
evento del teclado: keypress, keydown y keyup
cada tecla tiene asignado un codigo ASCII, le cual es un numero que representa a cada tecla.
*/

let texto1 = document .getElementById("mitexto");

function verNumero(event){
    if(event.keyCode < 48 || event.keyCode > 57){
        //Propiedad obsoleta, no se recomienda su uso, pero funciona en todos los navegadores.
        event.preventDefault();
    };
};

texto1.addEventListener("keydown", verNumero);

// El caracter es un número, pero es imprimible, se previene su entrada con preventDefault().
let numeros= document.getElementById("mynumber");
function verificarNumero(event){
    const regex = /^[0-9]$/;
    if(!regex.test(event.key) && event.key.length === 1){
        event.preventDefault();
    }
};

numeros.addEventListener("keydown", verificarNumero);

let documentoNUIP = document.getElementById("identificacion");
function validarNUIP(event){
    const teclasPermitidas = ["Backspace", "Delete", "ArrowLeft",
    "ArrowRight", "Tab"];
    if ((event.key < '0' || event.key > '9') && !teclasPermitidas.includes
    (event.key)) {
        event.preventDefault();
    }
}
documentoNUIP.addEventListener("keydown", validarNUIP);

// funcion para verificar las teclas que oprimio el usuario.
documentoNUIP.addEventListener("keyup", function(event){
    console.log("Tecla oprimida: ", event.target.value);
// Con esto se obtiene el valor del input en el momento que se suelta la tecla, es decir, despues de que se oprime y se suelta.
});

documentoNUIP.addEventListener("keypress", function(event){
    console.log("Carácter ingresado por el usuario: ", event.key);
// Con esto se obtiene el carácter que se ingresó en el input, es decir, despues de que se oprime la tecla y antes de que se suelte.
});


//funciobes para capturar las teclas pulsadas por el ususario
let TextArea = document.getElementById("catchKey");
let TextUser = "";
let readOnlyArea = document.getElementById("readKey");

function validarTexto(event){
    const regex = /^[a-zA-Z\s]$/; // Letras mayusculas, minusculas y espacios
    const teclasPermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter"];

    //Bloquear la entrada de caracteres que no sean letras, espacios o teclas permitidas
    if (!regex.test(event.key) && !teclasPermitidas.includes(event.key)) {
        event.preventDefault();
    }
}

// Escuchar el evento keydown para capturar las teclas pulsadas
textArea.addEventListener("keydown", validarTexto);

textArea.addEventListener("keyup", function(event){
    textUser = event.target.value; // Almacenar las entradas de teclas del usuario.
    console.log("Texto ingresado por el usuario: ", event.target.value);
    readOnlyArea.value = textUser; // Mostrar el texto ingresado en el área de solo lectura.
});

// Mostrar la tecla presionada en tiempo real
textArea.addEventListener("keypress", function(event){
    console.log("Caracter ingresado por el usuario: ", event.key);
});










