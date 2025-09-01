class CuentaBancaria{
    #contraseña  //Privado
    #cedula
    #saldo
    constructor(dueño, contraseña, cedula, correo, saldo){
        this.dueño = dueño
        this.#contraseña = contraseña
        this.#cedula = cedula
        this.correo = correo
        this.#saldo = saldo
    }

    consultarSaldo(contraseña, cedula){
        if(this.#cedula == cedula && this.#contraseña == contraseña)
        {
            console.log("su saldo es:" + this.#saldo)
        }else{
            console.log("Usted no tiene acceso a esta informacion")
        }
    }
}

// objeto -> Instancia de la clase. (Hecho a partir de la clase)

let cuenta1 = new CuentaBancaria("Brahiam", 1234, 100100, "brahiam@gmail.com", 200000)

cuenta1.consultarSaldo("abcd", 100101)