// array, object, tuple

let bazarList: string[] = ["eggs", "milk", "sugar"];

bazarList.push('banana');

let mixedArr: (string | number)[] = ['eggs', 12, 'milk', 1, 'sugar'];

mixedArr.push('apple');

console.log(bazarList);

// --------------tuple--------------

let coordinates : [number, number] = [20, 30];

let couple : [string, string] = ['husband', 'wife'];

let nameAndRoll : [string, number] = ['Nabila', 79];

let distination :[string, string, number] = ['Dhaka', 'Jashore', 23];

// reference type: Object

const user : {
    organization: "Programming Hero"; // value => type: literal types
    firstName: string;
    middleName?: string; // optional type
    lastName: string;
    isMarried: boolean
} = {
    organization: 'Programming Hero',
    firstName: 'Nabila',
    lastName: 'Nawshin',
    isMarried: true,
}

// user.organization = "Programming Hero Fire";
console.log(user);