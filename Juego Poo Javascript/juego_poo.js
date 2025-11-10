const readline = require('readline');

// --- DATOS DEL JUEGO ---
// Nota: Se repiten los datos aquí para que el archivo sea independiente, como pediste.
const personajes = {
    vikingo: { nombre: "Vikingo", vida: 100, fuerza: 80 },
    guerrero: { nombre: "Guerrero Medioeval", vida: 90, fuerza: 85 },
    ogro: { nombre: "Ogro Gigante", vida: 70, fuerza: 95 }
};

const armaduras = {
    cuero: { nombre: "Armadura de cuero", defensa: 20, peso: 10 },
    hierro: { nombre: "Armadura de hierro", defensa: 50, fuerza: 30 },
    acero: { nombre: "Armadura de acero", defensa: 80, peso: 50 }
};

const armas = {
    espada: { nombre: "Espada larga", danio: 35, potencia: 20, peso: 15 },
    hacha: { nombre: "Hacha de batalla", danio: 45, potencia: 15, peso: 20 },
    mazo: { nombre: "Mazo pesado", danio: 50, potencia: 10, peso: 30 },
    arco: { nombre: "Arco largo", danio: 25, potencia: 30, peso: 8, rango: 50 }
};

const vehiculos = {
    caballo: { nombre: "Caballo de guerra", velocidad: 40, resistencia: 60 },
    carro: { nombre: "Carro de combate", velocidad: 50, resistencia: 80 },
    moto: { nombre: "Moto Mágica", velocidad: 70, resistencia: 40 },
    dragon: { nombre: "Dragón legendario", velocidad: 90, resistencia: 100 }
};

// --- CLASE GUERRERO (El centro del enfoque POO) ---
class Guerrero {
    constructor(personajeBase) {
        // Atributos base se asignan al crearse el objeto
        this.nombre = personajeBase.nombre;
        this.vida = personajeBase.vida;
        this.fuerza = personajeBase.fuerza;
        this.armadura = null;
        this.arma = null;
        this.vehiculo = null;
    }

    // Método: Define la acción de equipar armadura
    equiparArmadura(armadura) {
        this.armadura = armadura;
        console.log(`\n🛡️ ${this.nombre} se equipa ${armadura.nombre}.`);
    }

    // Método: Define la acción de equipar arma
    equiparArma(arma) {
        this.arma = arma;
        console.log(`⚔️ ${this.nombre} empuña ${arma.nombre}.`);
    }

    // Método: Define la acción de montar vehículo
    montarVehiculo(vehiculo) {
        this.vehiculo = vehiculo;
        console.log(`🐎 ${this.nombre} monta ${vehiculo.nombre}.`);
    }

    // Método: Muestra el estado del objeto de forma organizada
    mostrarEstadoFinal() {
        console.log("\n=== PERSONAJE CREADO (POO) ===");
        console.log(`** Nombre: ${this.nombre} **`);
        console.log(`Vida Base: ${this.vida}, Fuerza: ${this.fuerza}`);
        console.log(`Armadura: ${this.armadura.nombre} (Defensa: ${this.armadura.defensa})`);
        console.log(`Arma: ${this.arma.nombre} (Daño: ${this.arma.danio})`);
        console.log(`Vehículo: ${this.vehiculo.nombre} (Velocidad: ${this.vehiculo.velocidad})`);
        console.log('---------------------------------');
    }
}

// --- FUNCIÓN DE UTILIDAD PARA ENTRADA ASÍNCRONA (input()) ---
function preguntar(pregunta) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise(resolve => {
        rl.question(pregunta, (respuesta) => {
            rl.close();
            resolve(respuesta);
        });
    });
}

// --- FUNCIÓN GENÉRICA DE ELECCIÓN ---
async function elegirOpcion(titulo, catalogo) {
    console.log(`\n--- ${titulo} ---`);
    const listaClaves = Object.keys(catalogo);

    listaClaves.forEach((clave, indice) => {
        console.log(`${indice + 1}. ${catalogo[clave].nombre}`);
    });

    let seleccion = null;
    while (!seleccion) {
        const opcion = await preguntar("Selecciona un número: ");
        const indice = parseInt(opcion) - 1;

        if (indice >= 0 && indice < listaClaves.length) {
            const claveElegida = listaClaves[indice];
            seleccion = catalogo[claveElegida];
        } else {
            console.log("Opción no válida. Inténtalo de nuevo.");
        }
    }
    return seleccion;
}

// --- LÓGICA PRINCIPAL POO ---
async function mainPOO() {
    console.log("====================================================================");
    console.log("=== CREADOR DE PERSONAJES: ENFOQUE ORIENTADO A OBJETOS (JS) ===");
    console.log("====================================================================");

    // 1. Elegir personaje base y crear la INSTANCIA (Objeto)
    const baseElegida = await elegirOpcion("Elige tu personaje base", personajes);
    const miGuerrero = new Guerrero(baseElegida);

    // 2. Elegir y EQUIPAR usando los MÉTODOS del objeto
    const armaduraElegida = await elegirOpcion("Elige tu armadura", armaduras);
    miGuerrero.equiparArmadura(armaduraElegida); // Uso de un método

    const armaElegida = await elegirOpcion("Elige tu arma", armas);
    miGuerrero.equiparArma(armaElegida); // Uso de un método

    const vehiculoElegido = await elegirOpcion("Elige tu vehículo", vehiculos);
    miGuerrero.montarVehiculo(vehiculoElegido); // Uso de un método

    // 5. Mostrar el estado final del objeto
    miGuerrero.mostrarEstadoFinal();

    process.exit(0);
}

// Iniciar el juego
mainPOO();