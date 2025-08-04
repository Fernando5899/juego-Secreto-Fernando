let listaVacia = [];
let numeros1 = [10, 20, 30, 40, 50];
let lenguajesProgramacion = ['JavaScrpt', 'C', 'C++', 'Kotlin', 'Python'];
lenguajesProgramacion.push('Java', 'Ruby', 'GoLang');

function mostrarElementos() {
    console.log(lenguajesProgramacion);
}

mostrarElementos();
/*
function elementosAlrevez() {
    let inverso = lenguajesProgramacion.reverse();
    console.log(inverso);
}

elementosAlrevez();
*/
function elementosAlrevezManual() {
    let listaInvertida = [];
    for (let i = lenguajesProgramacion.length - 1; i >= 0; i--) {
        listaInvertida.push(lenguajesProgramacion[i]);
    }
    console.log(listaInvertida);
}

elementosAlrevezManual();

function promedioNumero() {
    let listaNumero = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let suma = listaNumero.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    let promedio = suma / listaNumero.length;
    console.log(`Lista de numeros: ${listaNumero}\nPromedio: ${promedio}`)
}

promedioNumero();

function tamañoNumero() {
    //Debemos de mostrar el numero mas grande y el mas pequeño de la lista de numeros
    let numeros = [1, 5, 3, 1, 3, 10];

    let maximo = Math.max(...numeros);
    let minimo = Math.min(...numeros);
    console.log(`Lista de numeros: ${numeros}`);
    console.log(`El numero mas alto de la lista es: ${maximo}`);
    console.log(`El numero mas bajo de la lista es: ${minimo}`);
}

tamañoNumero();

function suma() {
    let listaNumero = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let suma = listaNumero.reduce((acumulador1, valorActual1) => acumulador1 + valorActual1, 0);
    console.log(`Suma de la lista de numeros: ${suma}`);
}

suma();

function posicionElemento(lista, elemento) {
    return lista.indexOf(elemento);
}

console.log(posicionElemento(numeros1, 30));
console.log(posicionElemento(numeros1, 99));

function sumarListas(lista1, lista2) {
    if (lista1.length !== lista2.length) {
        throw new Error("Las listas deben de ser del mismo tamaño");
    }
    return lista1.map((valor, i) => valor + lista2[i]);
}

let lista1 = [1, 3, 4, 5];
let lista2 = [6, 7, 8, 9];
console.log(sumarListas(lista1, lista2));

function cuadradoLista(lista) {
    return lista.map(num => num ** 2);
}

let numerosCuadrado = [2, 3, 4];
console.log(cuadradoLista(numerosCuadrado));