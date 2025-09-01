class productoDigital{
#titulo
#precio
#autor
constructor(titulo, precio, autor){
    this.titulo = titulo
    this.precio = precio
    this.autor = autor
}

    get titulo(){
        return this.#titulo
    }

    set titulo(nuevoTitulo){
        this.#titulo = nuevoTitulo;
    }

    get precio(){
        return this.#precio
    }

    set precio(nuevoPrecio){
        this.#precio = nuevoPrecio
    }

    detalles(){
        console.log(`titulo ${this.titulo} - precio ${this.precio}`)
    }
}

class Ebook extends productoDigital{
    #Paginas
    constructor(titulo, precio, autor){
        super(titulo, precio, autor)
        this.#Paginas = []
    }

    establecerPaginas(numeropaginas){
        this.#Paginas.push(numeropaginas)
    }

    get paginas(){
        return this.#Paginas
    }
}

class cursoOnline extends productoDigital{
    #Lecciones
    constructor(titulo, precio, autor){
        super(titulo, precio, autor)
        this.#Lecciones = []
    }

    agregarLeccion(nombreLeccion){
        if(this.#Lecciones.includes(nombreLeccion)){
            console.log("la leccion ya esta en tu lista")
        }else{
            this.#Lecciones.push(nombreLeccion)
        }
    }
    get verLecciones(){
        return this.#Lecciones
    }
}

let miEbook = new Ebook("JavaScript Avanzado", 15.99, "Juan Pérez");
miEbook.establecerPaginas(120);
miEbook.establecerPaginas(80);
miEbook.detalles(); 
console.log(miEbook.paginas)

let miCurso = new cursoOnline("Curso de Programacion", 29.99, "Ana Martínez");
miCurso.agregarLeccion("Introducción");
miCurso.agregarLeccion("Matematicas");
miCurso.agregarLeccion("HTML");  
miCurso.detalles();
console.log(miCurso.verLecciones)