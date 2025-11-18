//? getter
// ? setter

class BankAccount {
    public readonly userId: number;
    public userName: string;
    protected _userBalance: number;
    constructor(userId: number, userName: string, userBalance: number){
        this.userId = userId;
        this.userName = userName,
        this._userBalance = userBalance
    }

    // // balance k set krtese;
    // addBalance(balance: number){
    //   return  this._userBalance = this._userBalance + balance;
    // };

    // ------------Setter use kre krte chai

    set addBalance(amount: number){     // set function e return deya lage na...automatically return hoye jai
        this._userBalance = this._userBalance + amount;
    }


    // Getter use kore get krte chai
    get getBalance(){
        return this._userBalance;
    }
}
const nabilaAccount = new BankAccount(111, "Nabila", 20);

// nabilaAccount.addBalance(100);  // function call kte hosce
// nabilaAccount.addBalance(60);

// console.log(nabilaAccount.getBalance());   // function call krte hosce

nabilaAccount.addBalance = 100;
nabilaAccount.addBalance = 60;

console.log(nabilaAccount.getBalance);
console.log(nabilaAccount);