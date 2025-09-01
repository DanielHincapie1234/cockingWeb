// singleton es un patron de diseño que se usa para crear una sola instancia de una clase, esto es muy util para crear clases que solo se pueden instanciar una vez, como por ejemplo una clase que se encargue de la conexion a la base de datos, una clase que se encargue de la configuracion de la aplicacion, etc.


export class MyService {
  static instance: MyService | null = null;
  private constructor(private name: string){}

  getName(){
    return this.name;
  }

  static create(name: string){
    if(MyService.instance === null){
      console.log("Creando una instancia una sola vez");
      MyService.instance = new MyService(name);
    }
    return MyService.instance;
  }
}

const myService1 = MyService.create("Service 1");
console.log(myService1.getName());

const myService2 = MyService.create("Service 2");
console.log(myService2.getName());

console.log(myService1 === myService2);




