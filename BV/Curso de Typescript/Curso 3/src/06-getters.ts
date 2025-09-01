//* Getters -> Son métodos que se usan para obtener el valor de un atributo.
//* Todos los getters deben retornar un valor.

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
}

const myDate = new MyDate();
console.log("2000 is leap year:", myDate.isLeapYear);

const myDate2 = new MyDate(2001);
console.log("2001 is leap year:", myDate2.isLeapYear);
