// dynamically generalize kora


type GenericArray<value> = Array<value>
// const friends :string []= ['Mr. X ', 'Mr. Y', 'Mr. Z'];

const friends :GenericArray<string> = ['Mr. X ', 'Mr. Y', 'Mr. Z'];

// const rollNumbers: number[] = [4, 5, 7, 22];

const rollNumbers: GenericArray<number> = [4, 5, 7, 22];

// const isEligibleList: boolean[] = [true, false, true];

const isEligibleList: GenericArray<boolean> = [true, false, true];

type User = {name: string, age: number};


const userList: GenericArray<User> = [
    {
        name: 'Nabila',
        age: 32
    }, 
    {
        name: 'Nawshin',
        age: 35
    }
]


const sqrFunc = (value: number) => {
    return value * value;
};

sqrFunc(4);

type Coordinates<X,Y> = [X, Y];

const corordinates1 : Coordinates<number, number> = [20, 30];
const corordinates2 : Coordinates<string, string> = ['20', '30'];
 