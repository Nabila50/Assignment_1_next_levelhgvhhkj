type User = {
    name: string;
    age: number;
};

//! Interface only work on Object type data: like array, object, function (it is a special kind of object)


interface IUser {
    name: string,
    age: number,
}
type Role = {
    role: 'admin' | 'user';
};

type UserWithRole = User & Role;

interface IUserWithRole extends IUser{
    role: 'admin' | 'user';
}


const user1 : IUserWithRole = {
    name: 'Mr. X',
    age: 29,
    role: 'admin',
};

const user2 : IUser = {
    name: 'Mr. Y',
    age: 67,
};

type IsAdmin= boolean;

const isAdmin: IsAdmin = false;

// ----------------interface use in Function.------------------------

type Add = (num1: number, num2: number) => number;

interface IAdd {
    (num1: number, num2: number): number;
}

const add: IAdd = (num1, num2) => num1 + num2;