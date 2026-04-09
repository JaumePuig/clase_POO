import { mascota, superMascota, perro, gato } from './Mascota.js';

const m_perro = new mascota("Toby", "Perro");
const m_gato = new mascota("Misifu", "Gato");

m_perro.saludar();
m_gato.saludar();

const superPerro = new superMascota("Algodon de azucar", "Terreneitor");

superPerro.usarPoder();

const sanche = new perro("Pedro", "Perro");

sanche.hacerSonido();

function tareaTerminada(){
    console.log("¡Tarea terminada!");
}

function hacerTarea(materia, callback){
    console.log("Haciendo tarea de " + materia);
    callback();
}

hacerTarea("matematicas", tareaTerminada);