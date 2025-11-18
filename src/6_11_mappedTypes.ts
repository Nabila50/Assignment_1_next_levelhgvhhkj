// ? Mapped Types

// map

const arrayOfNum : number[] = [1, 4, 6];
const arrayOfString : string[] = ['1', '4', '6'];

const arrayOfStringUsingMap : string[] = arrayOfNum.map((num) => num.toString());

console.log(arrayOfStringUsingMap);


// Map type

const user = {
    id: 222
};

user['id']

type AreaOfNum = {
    height: number;
    width: number;
};

type height = AreaOfNum['height']

// type AreaOfString = {
//     height: string;
//     width: string;
// }

type AreaOfString = {
    [key in 'height' | 'width'] : string;
};

// ----------for boolean---------------------
type Area<T> = {
    [key in keyof T] : T[key];
};

const area1 : Area<{height: string; width: number}> = {
    height: '50',
    width: 39,
}



