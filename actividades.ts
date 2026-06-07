// Ejercicio 1: Declarar y asignar tipos primitivos
// Crea un programa en TypeScript donde se declaren variables para almacenar tu
// nombre, edad y si eres estudiante, utilizando los tipos de datos correctos.
// Luego, imprime esos valores en la consola.

let nombre: string = "Lilen";
let edad: number = 34;
let esEstudiante: boolean = true;

console.log(`${nombre} tiene ${edad} años y es estudiante: ${esEstudiante}`);

// Ejercicio 2: Modifica el valor de una variable
// Declara una variable con el tipo any, asigna inicialmente un valor numérico,
// luego cambia su valor por una cadena de texto, y finalmente imprime ambos
// valores.

let anio: any = 34; // valor inicial
const anioNumerico = anio;
anio = "Treinta y cuatro"; // valor cambiado
const anioString = anio;

console.log(`Numerico: ${anioNumerico} - String: ${anioString}`);

// Ejercicio 3: Combina variables primarias
// Declara variables para almacenar tu nombre y edad. Combina esas variables en
// un solo mensaje usando plantillas de cadena (template literals) e imprímelo en
// la consola.

const name: string = "Luciano";
const age: number = 26;
const message: string = `Mi nombre es ${name} y tengo ${age} años.`;

console.log(message);

// Ejercicio 4: Parámetros opcionales simulados
// Declara dos variables, una para almacenar un nombre y otra para almacenar una
// edad. Si la edad no se asigna, debes imprimir un mensaje que diga "Edad no
// proporcionada". Si se asigna la edad, imprímela junto al nombre.

const nom: string = "Alejandro";
const anios: number | undefined = undefined;

let mensaje: string;

if (anios !== undefined) {
  mensaje = `Nombre: ${nom}, Edad: ${anios}`;
} else {
  mensaje = `Nombre: ${nom}, Edad no proporcionada`;
}

console.log(mensaje);

// Ejercicio 5: Datos nulos y diferenciados
// Declara una variable de tipo string | null. Asigna inicialmente un valor de cadena,
// y luego cambia su valor a null. Imprime ambos estados en la consola, explicando
// el significado de null en TypeScript.

let nomb: string | null = "Juan";
console.log(nomb); // Juan

nomb = null;
console.log(nomb); // null

let a: string | undefined;  // existe pero sin valor aún
let b: string | null = null; // existe y decidimos que no tiene valor

console.log(a); // undefined
console.log(b); // null

// Ejercicio 6: Uso de unknown
// Declara una variable de tipo unknown. Asigna diferentes tipos de valores a esta
// variable, y utiliza el operador typeof para verificar el tipo antes de imprimir los
// valores.

let dato: unknown;

dato = "Sebastian";
if (typeof dato === "string") {
    console.log("String:", dato);
}

dato = 30;
if (typeof dato === "number") {
    console.log("Número:", dato);
}

dato = false;
if (typeof dato === "boolean") {
    console.log("Boolean:", dato);
}

// Ejercicio 7: Tipos literales
// Usa un tipo literal para declarar una variable que solo acepte uno de los valores:
// "Lunes", "Martes", "Miércoles". Intenta asignar otros valores y observa el error en
// TypeScript.

let dia: "Lunes" | "Martes" | "Miércoles";

dia = "Lunes";
console.log(dia);

dia = "Martes";
console.log(dia);

dia = "Miércoles";
console.log(dia);

// Error de TypeScript:
// dia = "Jueves";
// console.log(dia);

// Ejercicio 8: Cálculo simple con datos primitivos
// Declara dos variables numéricas, realiza una operación matemática simple con
// ellas (como una suma), y guarda el resultado en una tercera variable. Imprime el
// resultado.

let numero1: number = 10;
let numero2: number = 15;
let suma: number = numero1 + numero2;

console.log(suma);

// Ejercicio 9: Comparaciones lógicas
// Declara dos variables booleanas y realiza una comparación lógica (como AND,
// OR). Imprime el resultado.

let valor1: boolean = true;
let valor2: boolean = false;

let result: boolean = valor1 && valor2;

console.log(result);

// Ejercicio 10: Uso de objetos
// Declara un objeto en TypeScript con propiedades de tipo string, number y
// boolean. Accede a estas propiedades e imprímelas en la consola.

let objeto: {propiedad1: string; propiedad2: number; propiedad3: boolean} = {
  propiedad1: "campera",  
  propiedad2: 100,
  propiedad3: true 
};

console.log("Producto:", objeto.propiedad1);
console.log("Precio:", objeto.propiedad2);
console.log("Disponible:", objeto.propiedad3);