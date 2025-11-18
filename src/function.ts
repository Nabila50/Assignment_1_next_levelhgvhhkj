// ? types of two function
// 1. arrow function, 2. normal function

function addNormal(num1 : number, num2 : number): number{
    return num1 + num2;
}

const addArrow = (num1 : number, num2: number): number => 
    num1 + num2;
 

addArrow(2, 2);

// object => function => method

const poorUser = {
    name: 'Nabila',
    balance: 0,
    addBalance(value: number) : number {
        const totalBalance =  this.balance + value;
        return totalBalance;
    }
};

poorUser.addBalance(10000);

// call back function

const arr: number[] = [1, 4, 6]

const sqrArray = arr.map((elem: number): number=> elem*elem);