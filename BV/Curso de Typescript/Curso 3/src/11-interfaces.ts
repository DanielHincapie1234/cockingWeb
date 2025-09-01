interface Driver {
  database: string,
  password: string,
  port: number,
  connect(): void,
  disconnect(): void,
  isConnected(name: string): boolean,
}

/* const driver: Driver = {
  database: "mysql",
  password: "123456",
  port: 3306,
} */

// Interface es una forma de definir un contrato que debe cumplir una clase, esto quiere decir que la clase debe tener todas las propiedades y metodos que se definen en la interface, si no se cumple, el compilador de typescript nos avisara

class PostgresDriver implements Driver {
  constructor(
    public database: string,
    public password: string,
    public port: number,
    private host: string,
  ){}

  connect(): void {}
  disconnect(): void {}
  isConnected(name: string): boolean {
    return true
  }
}

class OracleDriver implements Driver {
  constructor(
    public database: string,
    public password: string,
    public port: number,
  ){}

  connect(): void {}
  disconnect(): void {}
  isConnected(name: string): boolean {
    return true
  }
}
