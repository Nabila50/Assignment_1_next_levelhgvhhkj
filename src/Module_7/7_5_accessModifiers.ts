class BankAccount {
  public readonly userId: number;
  public userName: string;
  protected _userBalance: number;
  constructor(userId: number, userName: string, userBalance: number) {
    this.userId = userId;
    (this.userName = userName), (this._userBalance = userBalance);
  }

  addBalance(balance: number) {
    this._userBalance = this._userBalance + balance;
  }
}

const nabilaAccount = new BankAccount(111, "Nabila", 20);

nabilaAccount.addBalance(100);
nabilaAccount.addBalance(100);

console.log(nabilaAccount);
