//* Constructor -> Es un método especial que se ejecuta automáticamente cuando se crea una instancia de la clase.

export class MyDate {
  constructor(
    public year: number = 2000,
    public month: number = 7,
    private day: number = 22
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
}

const myDate = new MyDate();
console.log(myDate.printFormat());

const myDate2 = new MyDate(2025, 6, 19);
console.log(myDate2.printFormat());