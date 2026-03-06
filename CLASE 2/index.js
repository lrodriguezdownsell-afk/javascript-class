/*const number = 10;
const mod = number % 2;



let a=3;
let b=5;

a += b;

//console.log(a ** b);

console.log(Math.pow(a,b));

console.log(a);

const limitNum = 11;

for(let i=0;i<=limitNum;i++){
    console.log("2 x " + i +" =" + 2 *i);
}*/

//Ejercicio 1
/*
const number = prompt("Escribe un número:");

if(number %2 == 0){
console.log("El  numero es par");
}
else{
    console.log("El numero es impar");
}*/


//Ejercicio 2
/*
const a = 10;
const b = 20;

if(a>b){
//console.log("a: ${a)";

if(typeof a!="number" || typeof b != "number"){

console.log("A o B no son valores numericos");

}else if(a>b){
console.log(`a:${a} es mayor que b:${b}`);
}
else if(a === b){
  console.log(`a:${a} es igual a b:${b}`);  
}
else{
console.log("El valor de a es menor que b");
}


}*/

//Ejercicio 3
/*
const a = 2;
const b = 3;

const operator = prompt("Ingresa el operador(*,/,+,-):");

switch (operator){

case "+":
    console.log(`La suma es: ${a+b}`);
    break;

case "-":
    console.log(`La resta es: ${a-b}`);
    break;

case "*":
    console.log(`El producto es: ${a*b}`);
    break;

case "/":
    console.log(`La division es: ${a/b}`);
    break;

default:
console.log("Operacion invalida");
break;
}*/

//Ejercicio 4
/*
const userAge = prompt("Ingresa tu edad:");
if (userAge>=18){
    console.log("Eres apto para votar");
}    
else{
    console.log("No eres apto para votar");
}*/

//Ejercicio 5
/*
const usuario = prompt("Ingresa tu usuario:");
const password = prompt("Ingresa tu contraseña");
if(usuario == "admin" && password=="1234"){
    console.log("Acceso concedido");
}else{
    console.log("Acceso incorrecto");
}*/

//Ejercicio 6
/*
const nota = prompt("Ingresa nota:");
if(nota >=90 && nota<= 100){
    console.log("Excelente");
}else if(nota >=70 && nota<= 89){
console.log("Aprobado");
}else if(nota >=50 && nota<= 69){
console.log("En recuperacion");
}else if(nota >=0 && nota<= 49){
console.log("Reprobado");
}
else{
    console.log("Nota incorrecta");
}*/


//Ejercicio 7
/*
const numero =prompt("Ingresa numero:");
if(isNaN(numero)){
console.log("No es un número");
}else if(numero ==""){
console.log("Vacio, por favor ingrese un numero");
}
else if(numero>0){
    console.log("Número positivo");
}else if(numero<0){
    console.log("Número negativo");
}else{
console.log("Cero");
}*/



//Ejercicio 8

let monto_compra =prompt("Ingresa monto de compra:");
let descuento;
let monto_descuento;
let resultado;

if(monto_compra>100)
 {
    descuento = 0.2; 
    monto_descuento = monto_compra*descuento;
    resultado=monto_compra-monto_descuento;
    console.log(`Compra:${monto_compra}`);
    console.log(`Descuento:${descuento*100}%`);   
    console.log("Total:" +  resultado);
 }else if(monto_compra >50)
 {
    descuento = 0.1; 
    monto_descuento = monto_compra*descuento;
    resultado=monto_compra-monto_descuento;
    console.log(`Compra:${monto_compra}`);
    console.log(`Descuento:${descuento*100}%`);   
    console.log("Total:" +  resultado);



 }
else if(monto_compra<=50)
 {  
    descuento = 0; 
    monto_descuento = monto_compra*descuento;
    resultado=monto_compra-monto_descuento;
    console.log(`Compra:${monto_compra}`);
    console.log(`Descuento:${descuento*100}%`);   
    console.log("Total:" +  resultado);

  }
  else{
    console.log(`Error`);  
  }


 //Ejercicio 9
/*
const año =prompt("Ingresa año:");
if(isNaN(año)){
    console.log("Error");
}else{

    if(año % 4 === 0 && año % 100 !== 0 || año % 400 === 0){
        console.log("Año bisiesto");
    } else{
        console.log("Año no bisiesto");
    }
}*/

//Ejercicio 10
/*
let opcion;
console.log("OPCIONES:");
console.log("1-->Ver Perfil");
console.log("2-->Editar Perfil");
console.log("3-->Eliminar Cuenta");
console.log("4-->Salir");
opcion =prompt("Ingrese opcion:");

switch(opcion) {
    case "1":
        console.log("Ver perfil");
        break;
    case "2":
        console.log("Editar perfil");
        break;
    case "3":
        console.log("Eliminar cuenta");
        break;
    case "4":
        console.log("Salir");
        break;
    default:
        console.log("No esta dentro de las opciones")
}*/