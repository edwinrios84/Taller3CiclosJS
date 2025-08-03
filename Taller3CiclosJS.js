// 1.	Hacer un programa que calcule la suma de los N primeros números naturales, dónde N es el número límite ingresado.
let limite = parseInt(prompt("Ingrese el número límite N:"));
let suma = 0;
for (let i = 1; i <= limite; i++) {
    suma += i;
}
document.write(`La suma de los primeros ${limite} números naturales es: ${suma}<br>`);

// 2.	Hacer un programa que pida el nombre de un estudiante y N notas, calcular el promedio de las notas y determinar si el estudiante aprueba o reprueba; (Aprueba con un promedio de 3).
let nombreEstudiante = prompt("Ingrese el nombre del estudiante:");
let cantidadNotas = parseInt(prompt("Ingrese la cantidad de notas:"));
let sumaNotas = 0;
for (let i = 1; i <= cantidadNotas; i++) {
    let nota = parseFloat(prompt(`Ingrese la nota ${i}:`));
    sumaNotas += nota;
}
let promedio = sumaNotas / cantidadNotas;
document.write(`El promedio de ${nombreEstudiante} es: ${promedio}<br>`);
if (promedio >= 3) {
    document.write(`${nombreEstudiante} aprueba.<br>`);
}else {
    document.write(`${nombreEstudiante} reprueba.<br>`);
}

// 3.	Ingrese varios números enteros, muestre la cantidad de números ingresados y la suma de los mismos. Realice esta acción hasta que el usuario ingrese la palabra FIN.
let contadorNumeros = 0;
let sumaNumeros = 0;
while (true) {
    let entrada = prompt("Ingrese un número entero (o escriba 'FIN' para terminar):");
    if (entrada.toUpperCase() === "FIN") {
        break;
    }
    let numero = parseInt(entrada);
    if (!isNaN(numero)) {
        contadorNumeros++;
        sumaNumeros += numero;
    } else {
        document.write("Entrada no válida. Por favor, ingrese un número entero.<br>");
    }
}

// 4.	realice una tabla de multiplicar con cualquier número ingresado hasta el 30.
let numeroMultiplicar = parseInt(prompt("Ingrese un número para generar su tabla de multiplicar:"));
document.write(`Tabla de multiplicar del ${numeroMultiplicar}:<br>`);
for (let i = 1; i <= 30; i++) {
    document.write(`${numeroMultiplicar} x ${i} = ${numeroMultiplicar * i}<br>`);
}

// 5.	Cree la tabla de multiplicar de cualquier número ingresado de manera descendente.
let numeroMultiplicarDescendente = parseInt(prompt("Ingrese un número para generar su tabla de multiplicar descendente:"));
document.write(`Tabla de multiplicar descendente del ${numeroMultiplicarDescendente}:<br>`);
for (let i = 30; i >= 1; i--) {
    document.write(`${numeroMultiplicarDescendente} x ${i} = ${numeroMultiplicarDescendente * i}<br>`);
}

// 6.	Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado.
let intervalo = parseInt(prompt("Ingrese un número para contar del 1 al 30 en intervalos:"));
document.write(`Contando del 1 al 30 en intervalos de ${intervalo}:<br>`);
for (let i = 1; i <= 30; i += intervalo) {
    document.write(`${i}<br>`);
}

// 7.	Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado, de manera regresiva.
let intervaloRegresivo = parseInt(prompt("Ingrese un número para contar del 30 al 1 en intervalos:"));
document.write(`Contando del 30 al 1 en intervalos de ${intervaloRegresivo}:<br>`);
for (let i = 30; i >= 1; i -= intervaloRegresivo) {
    document.write(`${i}<br>`);
}

// 8.	Digite un número (altura) y a partir de él cree una escalera de asteriscos o el carácter que desee; con esa altura. Deberá quedar así, si ponemos una altura de 5.
let altura = parseInt(prompt("Ingrese la altura de la escalera:"));
for (let i = 1; i <= altura; i++) {
    let escalera = "";
    for (let j = 1; j <= i; j++) {
        escalera += "*"; // Puede cambiar "*" por cualquier otro carácter
    }
    document.write(`${escalera}<br>`);
}

// 9.	Digite un número (altura) y a partir de él cree una escalera invertida de asteriscos o el carácter que desee; con esa altura. Deberá quedar así, si ponemos una altura de 5.
let alturaInvertida = parseInt(prompt("Ingrese la altura de la escalera invertida:"));
for (let i = alturaInvertida; i >= 1; i--) {
    let escaleraInvertida = "";
    for (let j = 1; j <= i; j++) {
        escaleraInvertida += "*"; // Puede cambiar "*" por cualquier otro carácter
    }
    document.write(`${escaleraInvertida}<br>`);
}

// 10. Cree un programa que permite registrar el número de compras que se venden cada día. pedir al usuario cuantos productos va a comprar y registrar el precio unitario, calcular el valor total de cada compra y al finalizar el día calcular cuántas facturas se hicieron y el total general.
// Cliente #1
// No. Productos: 3
// valor  p1 : 4,500
// valor p2: 2,000
// valor p3: 3,500
// total compra: 10.000
// Cliente #2
// No. Productos: 2
// valor  p1 : 1,500
// valor p2: 2,000
// total compra: 3.500
// Total Ventas del dia: 2
// Total General del dia: 13.500
let cantidadCompras = parseInt(prompt("Ingrese la cantidad de compras del día:"));
let totalGeneralCompras = 0;
for (let i = 1; i <= cantidadCompras; i++) {
    let cantidadProductos = parseInt(prompt(`Ingrese la cantidad de productos para la compra ${i}:`));
    let totalCompra = 0;
    for (let j = 1; j <= cantidadProductos; j++) {
        let precioUnitario = parseFloat(prompt(`Ingrese el precio unitario del producto ${j} de la compra ${i}:`));
        totalCompra += precioUnitario;
    }
    document.write(`Total compra ${i}: ${totalCompra}<br>`);
    totalGeneralCompras += totalCompra;
}
document.write(`Total de compras del día: ${cantidadCompras}<br>`);
document.write(`Total general del día: ${totalGeneralVentas}<br>`);

// 11.	 Cree un programa que calcule el promedio de 3 notas para 3 alumnos, el programa debe mostrar lo siguiente:
// Nombre Alumno #1 Jossy tello
// Materia: Matemáticas
// Nota 1 : 4,5
// Nota 2: 4
// Nota 3: 3,5
// Promedio: 4
// Nombre Alumno #2 Angela Robledo
// Materia: Física
// Nota 1 : 4,5
// Nota 2: 2,5
// Nota 3: 5
// Promedio: 4,2
let cantidadAlumnos = 3;
for (let i = 1; i <= cantidadAlumnos; i++) {
    let nombreAlumno = prompt(`Ingrese el nombre del alumno #${i}:`);
    let materia = prompt(`Ingrese la materia del alumno #${i}:`);
    let nota1 = parseFloat(prompt(`Ingrese la Nota 1 de ${nombreAlumno} (${materia}):`));
    let nota2 = parseFloat(prompt(`Ingrese la Nota 2 de ${nombreAlumno} (${materia}):`));
    let nota3 = parseFloat(prompt(`Ingrese la Nota 3 de ${nombreAlumno} (${materia}):`));
    let promedio = (nota1 + nota2 + nota3) / 3;
    document.write(`Nombre Alumno #${i}: ${nombreAlumno}<br>`);
    document.write(`Materia: ${materia}<br>`);
    document.write(`Nota 1: ${nota1}<br>`);
    document.write(`Nota 2: ${nota2}<br>`);
    document.write(`Nota 3: ${nota3}<br>`);
    document.write(`Promedio: ${promedio.toFixed(2)}<br><br>`);
}

// 12. Cree tabla de números del 1 al 15 mínimo en HTML. la salida se debe ver así:
// 1	2	3	4	5
// 6	7	8	9	10
// 11	12	13	14	15
let tablaHTML = "<table border='1'><tr>";
for (let i = 1; i <= 15; i++) {
    tablaHTML += `<td>${i}</td>`;
    if (i % 5 === 0) {
        tablaHTML += "</tr><tr>";
    }
}
tablaHTML += "</tr></table>";
document.write(tablaHTML);

// 13.	 Cree un programa que pida la edad a 10 estudiantes y determine cuántos son menores de edad y cuales son mayores de edad.
let cantidadEstudiantes = 10;
let menoresEdad = 0;
let mayoresEdad = 0;
for (let i = 1; i <= cantidadEstudiantes; i++) {
    let edad = parseInt(prompt(`Ingrese la edad del estudiante #${i}:`));
    if (edad < 18) {
        menoresEdad++;
    } else {
        mayoresEdad++;
    }
}
document.write(`Cantidad de menores de edad: ${menoresEdad}<br>`);
document.write(`Cantidad de mayores de edad: ${mayoresEdad}<br>`);

// 14.	Utiliza la función Math.ramdon() para generar un número aleatorio y compararlo con el que el usuario digite. tienes 3 intentos para acertar.
let numeroAleatorio = Math.floor(Math.random() * 100) + 1; // Número aleatorio entre 1 y 100
let intentos = 3;
let acertado = false;
while (intentos > 0 && !acertado) {
    let numeroUsuario = parseInt(prompt(`Adivina el número (tienes ${intentos} intentos):`));
    if (numeroUsuario === numeroAleatorio) {
        document.write("¡Felicidades! Has acertado el número.<br>");
        acertado = true;
    } else if (numeroUsuario < numeroAleatorio) {
        document.write("El número es mayor. Intenta de nuevo.<br>");
    } else {
        document.write("El número es menor. Intenta de nuevo.<br>");
    }
    intentos--;
}
if (!acertado) {
    document.write(`Lo siento, has agotado tus intentos. El número era: ${numeroAleatorio}<br>`);
}
// 15.	Cree un programa que imprima los números del 1 al 100
