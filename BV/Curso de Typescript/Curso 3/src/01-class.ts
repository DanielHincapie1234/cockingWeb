//* Clases -> Una clase es una estructura en la programación que sirve para crear objetos con características (atributos) y comportamientos (metodos) definidos. Es como un molde: a partir de la clase puedes crear muchos objetos similares, pero cada uno puede tener sus propios valores.


//* Constructor -> Es un método especial que se ejecuta automáticamente cuando se crea una instancia de la clase.
//* Atributos -> Son las cosas que definen a la clase.
//* Métodos -> Son las acciones que puede realizar la clase.

//* Instancia -> Es cuando se crea un objeto apartir de la clase.


class MyDate {
  year: number;
  month: number;
  day: number;

  constructor(year: number, month: number, day: number) {
    this.year = year;
    this.month = month;
    this.day = day;
  }

}

const myDate = new MyDate(2025, 6, 19);
console.log(myDate);






