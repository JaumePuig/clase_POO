class nave {
  constructor(nombre, vida) {
    this.nombre = nombre;
    this.vida = vida;
  }

  recibirDano(cantidad) {
    this.vida -= cantidad;
  }

  atacar(objetivo) {}
}

class escuadron extends nave {
  constructor(nombre, vida, ataque, defensa) {
    super(nombre, vida);
    this.ataque = ataque;
    this.defensa = defensa;
  }
  atacar(objetivo) {
    console.log(this.nombre + " ataca a " + objetivo.nombre);
    let damage = this.ataque - objetivo.defensa + 1;
    console.log(objetivo.nombre + " recibe " + damage + " puntos de daño");
    objetivo.recibirDano(damage);
  }
}

function ganador(name) {
  console.log("El ganador es: " + name);
}

function combate(nave1, nave2, callback) {
  do {
    nave1.atacar(nave2);
    if (nave2.vida > 0) {
      nave2.atacar(nave1);
    }
  } while (nave1.vida > 0 && nave2.vida > 0);

  if (nave2.vida > 0) {
    callback(nave2.nombre);
  }else{
    callback(nave1.nombre);
  }
}

let nave1 = new escuadron("Escuadron fantasma", 100, 30, 20);
let nave2 = new escuadron("Escuadron toro", 50, 30, 10);

combate(nave1,nave2,ganador);