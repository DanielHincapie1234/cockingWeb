class Cliente{
    #nombre
    #direccion
    constructor(nombre, direccion){
        this.#nombre = nombre
        this.#direccion = direccion
    }

    getNombre(){
        return this.#nombre
    }

    getDireccion(){
        return this.#direccion
    }

    mostrarInfo(){
        return `Cliente: ${this.#nombre} - Direccion ${this.#direccion}`
    }

}

class Pedidos{
    #cliente
    #productos
    #estado
    constructor(cliente){
        this.#cliente = cliente
        this.#productos = []
        this.#estado = "pendiente"
    }


    agregarProducto(nombre, cantidad){
        this.#productos.push(
            {
                "nombreProducto": nombre,
                "cantidad": cantidad   
            }
        )
    }

    cambiarEstado(nuevoEstado){
        this.#estado = "Entregado"
    }

    mostrarResumen(){
        console.log("📦 pedido")
        console.log(this.#cliente.mostrarInfo())
        console.log("🛒 Productos")
        for(let i = 0; i < this.#productos.length; i++){
            console.log(`Nombre: ${this.#productos[i].nombreProducto} x Cantidad ${this.#productos[i].cantidad}`)
        }
        console.log("...")
        console.log("🚚 estado actual: " + this.#estado)
    }
}

let cliente1 = new Cliente("Juan", "Barrio Caribe")
let pedido1 = new Pedidos(cliente1)
pedido1.agregarProducto("Yogurt", 2)
pedido1.agregarProducto("Papas", 2)
pedido1.mostrarResumen()   