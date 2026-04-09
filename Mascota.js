export class mascota {
  constructor(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
  }

  saludar() {
    console.log(`¡Hola! Soy un ${this.tipo} y me llamo ${this.nombre}`);
  }

  hacerSonido() {}
}

export class superMascota extends mascota {
  usarPoder() {
    console.log("¡Estoy volando!");
  }
}

export class gato extends mascota {
  hacerSonido() {
    console.log("Miau!");
  }
}

export class perro extends mascota {
  hacerSonido() {
    console.log("¡Despierta! El gobierno te miente!");
  }
}
