//* Private -> private es un modificador de acceso que se usa para definir que una propiedad o metodo solo puede ser accedido dentro de la clase, esto es muy util para encapsular el codigo y evitar que se pueda acceder a propiedades o metodos que no deberian ser accesibles.

export class MyDate {
  private year: number;
  private month: number;
  private day: number;

  constructor(year: number, month: number, day: number) {
    this.year = year;
    this.month = month;
    this.day = day;
  }

  printFormat(): string {
    const day = this.addPadding(this.day);
    const month = this.addPadding(this.month);
    return `La fecha es: ${day}-${month}-${this.year}`;
  }

  private addPadding(value: number) {
    if (value < 10) {
      return `0${value}`;
    }
    return `${value}`;
  }

  add(amount: number, type: 'days' | 'months' | 'years') {
    if (type === 'days') {
      this.day += amount;
    } else if (type === 'months') {
      this.month += amount;
    } else if (type === 'years') {
      this.year += amount;
    }
  }

}

const myDate = new MyDate(2025, 6, 19);
console.log(myDate.printFormat());
myDate.add(3, 'days');
console.log(myDate.printFormat());
