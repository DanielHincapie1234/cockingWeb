//* Public -> Es el modificador de acceso por defecto, permite que el atributo o método sea accesible desde cualquier parte del programa. Se usa con la palabra reservada public o sin necesidad de escribirlo, es decir, typescript lo asume por defecto.

export class MyDate {
  public year: number;
  month: number;
  public day: number;

  constructor(year: number, month: number, day: number) {
    this.year = year;
    this.month = month;
    this.day = day;
  }

  printFormat(): string {
    return `La fecha es: ${this.day}-${this.month}-${this.year}`;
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
