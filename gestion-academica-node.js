//Importamos el módulo readline para interactuar por consola
const readline = require('readline');

//Configuramos la interfaz de lectura y escritura
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//Bloque 1: Variables globales necesarias
//Array global que almacenará todos los objetos estudiantes
let estudiantes = []

//Función para mostrar el menú y capturar la opción
function mostrarMenu() {
    console.log("\n--- SISTEMA DE GESTIÓN ACADÉMICA ---");
    console.log("1. Agregar estudiante");
    console.log("2. Mostrar estudiantes");
    console.log("3. Calcular promedio de un estudiante");
    console.log("4. Buscar primera letra repetida en nombre");
    console.log("5. Calcular suma recursiva hasta N");
    console.log("6. Salir");

    rl.question("\nElige una opción (1-6): ", (opcion) => {
        procesarOpcion(opcion);
    });
}

// Función principal del sistema (hace de 'main')
function iniciarSistema() {
    mostrarMenu();
}

// Lógica del menú implementada con switch
function procesarOpcion(opcion) {
    switch (opcion) {
        case '1':
            rl.question("Introduce el ID (número): ", (idStr) => {
                rl.question("Introduce el nombre: ", (nombre) => {
                    rl.question("Introduce la edad: ", (edadStr) => {
                        let id = parseInt(idStr);
                        let edad = parseInt(edadStr);
                        agregarEstudiante(id, nombre, edad);
                        mostrarMenu();
                    });
                });
            });
            break;

        case '2': // Mostrar estudiantes
            console.log("\n--- LISTA DE ESTUDIANTES ---");
            if (estudiantes.length === 0) {
                console.log("Todavía no hay estudiantes.");
            } else {
                for (let i = 0; i < estudiantes.length; i++) {

                    // BLOQUE 7: Muestro que this funciona llamando al método
                    estudiantes[i].mostrarInformacion();
                }
            }
            mostrarMenu();
            break;

        case '3': // Calcular promedio (BLOQUE 4)
            rl.question("Introduce el ID del estudiante: ", (idStr) => {
                let id = parseInt(idStr);
                calcularPromedio(id);
                mostrarMenu();
            });
            break;

        case '4':
            rl.question("Introduce un nombre para analizar: ", (nombreAAnalizar) => {
                let resultado = primeraLetraRepetida(nombreAAnalizar);
                console.log(resultado);
                mostrarMenu();
            });
            break;

        case '5':
            rl.question("Introduce un número entero positivo (N): ", (numeroStr) => {
                let n = parseInt(numeroStr);
                let resultado = sumaHastaN(n);
                console.log("Resultado: " + resultado);
                mostrarMenu();
            });
            break;

        case '6':
            console.log("Saliendo del sistema...");
            rl.close();
            break;

        // --- NOTA PARA EL PROFESOR ---
        // He añadido los casos 7, 8 y 9 (no visibles en el menú principal)
        // para poder probar por consola las funciones de los Bloques 3, 8 y 9.
        // que no tenían una opción asignada en el menú obligatorio.

        case '7': // OPCIÓN EXTRA para probar el BLOQUE 3
            rl.question("Introduce el ID del estudiante: ", (idStr) => {
                rl.question("Introduce la nota (0-10): ", (notaStr) => {
                    let id = parseInt(idStr);
                    let nota = parseFloat(notaStr); // parseFloat por si la nota tiene decimales
                    agregarNota(id, nota);
                    mostrarMenu();
                });
            });
            break;

        case '8': // OPCIÓN EXTRA para probar el BLOQUE 8
            mostrarEstudiantesDestacados();
            mostrarMenu();
            break;

        case '9': // OPCIÓN EXTRA para probar el BLOQUE 9 (Ámbito de variables)
            console.log("\n--- PRUEBA DEL BLOQUE 9 ---");
            demostrarAmbito();
            mostrarMenu();
            break;

        default:
            console.log("Opción no válida. Inténtalo de nuevo.");
            mostrarMenu();
            break;
    }

}


// BLOQUE 2 - Registro de Estudiantes
function agregarEstudiante(id, nombre, edad) {
    try {
        // 1. Validar que el ID sea un number
        if (typeof id !== 'number' || isNaN(id)) {
            throw new Error("El ID debe ser un número."); // Lanzo el error con throw
        }

        // 2. Validar que no exista otro estudiante con ese mismo ID
        // find() recorre el array. Si encuentra un estudiante con ese ID, lo guarda en la variable.
        let existe = estudiantes.find(est => est.id === id);
        if (existe) {
            throw new Error("Ya existe un estudiante con ese ID.");
        }

        // 3. Validar que el nombre sea un string y no esté vacío
        // trim() quita los espacios en blanco de los lados para que no nos cuelen un "   "
        if (typeof nombre !== 'string' || nombre.trim() === '') {
            throw new Error("El nombre debe ser un texto y no puede estar vacío.");
        }

        // 4. Validar que la edad sea un number entero positivo
        if (typeof edad !== 'number' || !Number.isInteger(edad) || edad <= 0) {
            throw new Error("La edad debe ser un número entero positivo.");
        }

        // Creo el objeto literal del estudiante.
        let nuevoEstudiante = {
            id: id,
            nombre: nombre,
            edad: edad,
            notas: [],

            // BLOQUE 7: Método mostrarInformacion usando this
            mostrarInformacion: function () {
                // this.notas.length da la cantidad de notas guardadas
                console.log("Nombre: " + this.nombre + " | Edad: " + this.edad + " | Notas registradas: " + this.notas.length);
            }
        };

        // Inserto el estudiante en el array global
        estudiantes.push(nuevoEstudiante);
        console.log("¡Estudiante agregado correctamente!");

    } catch (error) {
        // Si algún 'throw' salta arriba, la ejecución cae directamente aquí
        console.log("Error al registrar: " + error.message); // Mostrar mensaje claro
    } finally {
        // Esto se imprime SIEMPRE, haya habido error o no
        console.log("Intento de registro finalizado");
    }
}


// BLOQUE 3 - Gestión de Notas
function agregarNota(idEstudiante, nota) {
    // 1. Validar que la nota esté entre 0 y 10
    if (typeof nota !== 'number' || nota < 0 || nota > 10) {
        console.log("Error: La nota debe ser un número entre 0 y 10.");
        return; // Salgo de la función para que no siga ejecutando
    }

    let estudianteEncontrado = null;

    // 2. Buscar estudiante con bucle for
    for (let i = 0; i < estudiantes.length; i++) {
        // 3. Usar operador de comparación estricta ===
        if (estudiantes[i].id === idEstudiante) {
            estudianteEncontrado = estudiantes[i];
            break; // Si lo encuentro, rompemos el bucle para no dar más vueltas
        }
    }

    // 4. Validar que el estudiante exista
    if (estudianteEncontrado === null) {
        console.log("Error: No existe ningún estudiante con ese ID.");
        return;
    }

    // 5. Insertar nota con push
    estudianteEncontrado.notas.push(nota);
    console.log("¡Nota " + nota + " añadida correctamente a " + estudianteEncontrado.nombre + "!");
}


// BLOQUE 4 - Cálculo de Promedio
function calcularPromedio(idEstudiante) {
    // Busco al estudiante en el array
    let estudiante = estudiantes.find(est => est.id === idEstudiante);

    if (!estudiante) {
        console.log("Error: Estudiante no encontrado.");
        return; // Corto la ejecución aquí
    }

    let notas = estudiante.notas;

    // Controlo el error lógico de intentar dividir por cero si no hay notas
    if (notas.length === 0) {
        console.log("El estudiante " + estudiante.nombre + " no tiene notas todavía.");
        return;
    }

    // Calculo la suma manualmente con un bucle for
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }

    // Calculo el promedio (suma total entre la cantidad de notas)
    let promedio = suma / notas.length;

    // Muestro la nota media redondeada a 2 decimales
    console.log("El promedio de " + estudiante.nombre + " es: " + promedio.toFixed(2));

    // Evalúo el estado según las condiciones del documento
    if (promedio < 5) {
        console.log("Estado: Suspende");
    } else if (promedio >= 5 && promedio < 9) {
        console.log("Estado: Aprobado");
    } else if (promedio >= 9) {
        console.log("Estado: Excelente");
    }
}


// BLOQUE 5 - Análisis de Strings
function primeraLetraRepetida(nombre) {
    // 1. Validar que sea string
    if (typeof nombre !== 'string') {
        return "Error: No es un texto válido.";
    }

    // Paso todo el texto a minúsculas para que no distinga
    let nombreMinusculas = nombre.toLowerCase();

    // 2. Recorrer carácter por carácter
    for (let i = 0; i < nombreMinusculas.length; i++) {
        let letraActual = nombreMinusculas[i];

        // Compruebo si esa misma letra está en el resto de la palabra
        for (let j = i + 1; j < nombreMinusculas.length; j++) {
            if (letraActual === nombreMinusculas[j]) {
                // 3. Detectar primer carácter repetido y devolver letra repetida
                return "La primera letra repetida es: " + letraActual;
            }
        }
    }

    // 4. Devolver mensaje indicando que no hay repeticiones
    return "No hay letras repetidas.";
}

// BLOQUE 6 - Recursividad
function sumaHastaN(n) { //
    // 1. Validar que n sea number entero positivo
    if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n <= 0) {
        console.log("Error: n debe ser un número entero positivo.");
        return;
    }

    // 2. Caso base: si n es 1, la suma hasta 1 es 1
    if (n === 1) {
        return 1;
    }

    // 3. Caso recursivo: sumo n y llamo a la función con n-1
    return n + sumaHastaN(n - 1);
}


// BLOQUE 8 - Manipulación Avanzada de Arrays
function mostrarEstudiantesDestacados() {
    // 1. Usar filter() para obtener estudiantes con promedio >= 9
    let destacados = estudiantes.filter(est => {
        // Si no tiene notas, no puede ser destacado
        if (est.notas.length === 0) {
            return false;
        }

        // Calculo la media rápidamente
        let suma = 0;
        for (let i = 0; i < est.notas.length; i++) {
            suma += est.notas[i];
        }
        let promedio = suma / est.notas.length;

        // El colador deja pasar solo a los que tengan 9 o más
        return promedio >= 9;
    });

    // 2. Usar map() para extraer solo los nombres
    let nombresDestacados = destacados.map(est => est.nombre);

    // 3. Mostrar resultado en consola
    console.log("\n--- ESTUDIANTES DESTACADOS (>= 9) ---");
    if (nombresDestacados.length === 0) {
        console.log("Aún no hay estudiantes con promedio sobresaliente.");
    } else {
        console.log(nombresDestacados); // Mostrar resultado en consola
    }
}


// BLOQUE 9 - Ámbito de Variables

// 1. Variable global: Declarada fuera de cualquier función (ya tengo 'estudiantes', pero añado esta de ejemplo)
let cursoGlobal = "1º DAM";

function demostrarAmbito() {
    // 2. Variable local: Solo existe dentro de esta función
    let moduloLocal = "Lenguaje de Marcas";
    console.log("Ámbito Global: " + cursoGlobal);
    console.log("Ámbito Local: " + moduloLocal);

    // 3. Diferencia entre var y let
    if (true) {
        var variableVar = "Soy var: Me escapo del bloque if";
        let variableLet = "Soy let: Me quedo atrapada en el bloque if";
    }

    console.log(variableVar); // Esto funciona porque 'var' ignora el ámbito de bloque (las llaves del if).

    //console.log(variableLet);
    // ^ Si descomento la línea de arriba, daría error ("variableLet is not defined")
    // porque 'let' sí respeta el bloque y muere cuando termina el if.
}

// BLOQUE 10 - Manejo Global de Errores
// Encapsulo el flujo principal
try {
    iniciarSistema();
} catch (e) {
    console.log("Error general del sistema");
} finally {
    console.log("Sistema finalizado correctamente");
}
