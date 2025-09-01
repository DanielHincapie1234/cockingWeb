//* Métodos -> Son las acciones que puede realizar la clase, pueden ser públicos o privados. Es decir, que se pueden usar fuera de la clase o solo dentro de la clase. Y sirven para manipular los atributos de la clase.

export class MyDate {
  year: number;
  month: number;
  day: number;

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

