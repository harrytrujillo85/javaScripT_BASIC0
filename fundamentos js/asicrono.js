console.log("inico del codigo soncronico");

for (let f=0; f<10; f++){
    console.log(f);
}
console.log("fin del codigo sincronico");

//ejemplo de asicronia
console.log("inicio del codigo asincronico");

setTimeout(function(){
    for (let f=0; f<10; f++) {
        console.log(f);
    }
},3000);
console.log("fin del codigo asicronico");
    

