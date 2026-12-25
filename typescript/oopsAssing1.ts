class Bank {
  private Balance: number = 20000;

  constructor(Balance: number) {
    this.Balance = Balance;
  }
  get myBalance(): Number {
    return this.Balance;
  }
  set myBalance(value: number) {
    if (value >= 0) {
      this.Balance = value;
    } else {
      console.log("Invlaid Balance Amount");
    }
  }
  deposit(amount: number) {
    if (amount > 0) {
      this.Balance = this.Balance + amount;
    }
  }
}
