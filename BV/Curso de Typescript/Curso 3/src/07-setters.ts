//* Setters -> Son métodos que se usan para cambiar el valor de un atributo.
//* Todos los setters deben tener un parámetro.

export class MyDate {
  constructor(
    public year: number = 2000,
    public month: number = 7,
    private _day: number = 22
  ) {}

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

  get day() {
    return this._day;
  }

  get isLeapYear(): boolean {
    if (this.year % 400 === 0) return true;
    if (this.year % 100 === 0) return false;
    return this.year % 4 === 0;
  }

  set day(value: number) {
    if (value < 1 || value > 31) {
      throw ("El día no puede ser menor a 1 o mayor a 31");
    }
    this._day = value;
  }

}

const myDate = new MyDate();
console.log("2000 es bisiesto:", myDate.isLeapYear);

const myDate2 = new MyDate(2001);
console.log("2001 es bisiesto:", myDate2.isLeapYear);

myDate.day = 10;
console.log(myDate.printFormat());

myDate.day = 300;
console.log(myDate.printFormat());