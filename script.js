class Proyector{
    constructor(color, tamaño, forma, garantia, marca){
        this.color = color
        this.tamaño = tamaño
        this.forma = forma
        this.garantia = garantia
        this.marca = marca
    }
    verEspecificaciones(){
        console.log(`Nombre: ${this.nombre}`)
        console.log(`Color: ${this.color}`)
        console.log(`Tamaño: ${this.tamaño}`)
        console.log(`Forma: ${this.forma}`)
        console.log(`Garantia: ${this.garantia}`)
        console.log(`Marca: ${this.marca}`)
        
    }


    encender(){
        console.log("Proyector encendido")
    }

    apagar(){
        console.log("Proyector apagado...")
    }
}

let proyector1 = new Proyector("morado", "pequeño", "circulo", "true", "epson")
proyector1.verEspecificaciones()
proyector1.encender()
let proyector2 = new Proyector("rojo", "grande", "cuadrado", "false", "epson")
proyector2.verEspecificaciones()
proyector2.apagar()