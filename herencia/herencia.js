class Animal{
    constructor(nombre, edad){
        this.nombre = nombre
        this.edad = edad
    }

    hacerSonido(){
        console.log(`${this.nombre} hace un sonido`)
    }
}

let animal1 = new Animal("Max", 2)
animal1.hacerSonido()

class Gato extends Animal{
    constructor(nombre, edad, color){
        super(nombre, edad)
        this.color = color
    }

    hacerSonido(){
        super.hacerSonido()
        console.log("Maullado.... 🐈")
    }
}

let gato1 = new Gato("Jhoset", 1, "blanco")
gato1.hacerSonido()

class Perro extends Animal{
    ladrar(){
        console.log("Ladrando... 🐕")
    }
}

let perro1 = new Perro("Thomas", 16)
perro1.hacerSonido()
perro1.ladrar()

class Producto{
    constructor(nombre, precio){
        this.nombre = nombre
        this.precio = precio
    } 
    mostrarInfo(){
        console.log(`Nombre: ${this.nombre} --- Precio: ${this.precio}`)
    }
}

class ProductoAlimenticio extends Producto{
    constructor(nombre, precio, fechaVencimiento){
        super(nombre, precio)
        this.fechaVencimiento = fechaVencimiento
    }
    verificarVencimiento(){
        if(this.fechaVencimiento >= 15){
            console.log("El producto esta vencido")
        }else{
            console.log("El producto no esta vencido")
        }
    }
}

let productoAlimenticio1 = new ProductoAlimenticio("Yogurt Natural", 4500, 23)
productoAlimenticio1.mostrarInfo()
productoAlimenticio1.verificarVencimiento()

class ProductoElectronico extends Producto{
    constructor(nombre, precio, garantiaMeses){
        super(nombre, precio)
        this.garantiaMeses = garantiaMeses
    }
    mostrarGarantia(){
        console.log(`La garantia del producto es: ${this.garantiaMeses} meses`)
    }
}

let productoElectronico1 = new ProductoElectronico("Celular XPhone", 1200000, 12)
productoElectronico1.mostrarInfo()
productoElectronico1.mostrarGarantia()