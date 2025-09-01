class Lector{
    #nombre
    #numeroDocumento
    constructor(nombre, numeroDocumento){
        this.#nombre = nombre
        this.#numeroDocumento = numeroDocumento
    }

    getNombre(){
        return this.#nombre
    }

    getnumeroDocumento(){
        return this.#numeroDocumento
    }

    mostrarInfo(){
        return `Lector: ${this.#nombre} - Documento: ${this.#numeroDocumento}`
    }
}

class Prestamo{
    #lector
    #libros
    #estado
    constructor(Lector){
            this.#lector = Lector
            this.#libros = []
            this.#estado = "Activo"
    }

    AgregarLibro(titulo, autor){
        this.#libros.push(
            {
                "tituloLibro": titulo,
                "AutorLibro": autor
            }
        )

    }

    cambiarEstado(){
        this.#estado = "Inactivo"
    }

    mostrarResumen(){
        console.log("📚 Prestamo:")
        console.log(this.#lector.mostrarInfo())
        console.log("📖 Libros Prestados:")
        for(let i = 0; i < this.#libros.length; i++){
            console.log(`titulo: ${this.#libros[i].tituloLibro} x autor ${this.#libros[i].AutorLibro}`)
        }
        console.log("...")
        console.log("Estado del prestamo:" + this.#estado)
    }
}

let Lector1 = new Lector("Thomas", 100109)
let prestamo1 = new Prestamo(Lector1)
prestamo1.AgregarLibro("100 años de soledad", "Gabriel Garcia Marquez")
prestamo1.AgregarLibro("Cronica de una muerte anunciada", "Gabriel Garcia Marquez")
prestamo1.mostrarResumen()

let Lector2 = new Lector("jose", 100110)
let prestamo2 = new Prestamo(Lector2)
prestamo2.AgregarLibro("Mientras Llueve", "Fernando Soto Aparicio")
prestamo2.AgregarLibro("Cronica de una muerte anunciada", "Gabriel Garcia Marquez") n
prestamo2.mostrarResumen()

let Lector3 = new Lector("Cristian", 770770)
let prestamo3 = new Prestamo(Lector3)
prestamo3.AgregarLibro("Mientras Llueve", "Fernando Soto Aparicio")
prestamo3.AgregarLibro("El diablo en la botella", "Robert Louis")
prestamo3.cambiarEstado()
prestamo3.mostrarResumen()


