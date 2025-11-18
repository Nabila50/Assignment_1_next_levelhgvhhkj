type User = {
    id:number,
    name:{
        firstName: string;
        lastName: string
    },

    gender: 'male' | 'female';
    contactNo: string,
    address: {
        division: string,
        city: string
    }
};

const user1: User = {
    id: 123,
    name: {
        firstName: 'Nabila',
        lastName: 'Nawshin'
    },
    gender: 'female',
    contactNo: '08796',
    address:{
        division: 'Khulna',
        city: 'Jashore'
    },
};

const user2: User = {
    id: 123,
    name: {
        firstName: 'Nab',
        lastName: 'Nawsh'
    },
    gender: 'male',
    contactNo: '0188',
    address:{
        division: 'Dhaka',
        city: 'Dhaka sadar'
    },
};

// for boolean
type isAdmin = true;

const admin : isAdmin = true;

// for string;

type Name = string;

const myName : Name = 'Nabila';

// for function

type AddFunc = (num1 : number, num2: number) => number;

const add : AddFunc = (num1, num2) => num1 + num2;