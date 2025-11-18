// object destructuring
// array destructuring


const user ={
    id: 123,
    name:{
        firstName: "Nabila",
        middleName: 'Kadir',
        lastName: 'Nawshin',
    },
    gender: 'female',
    favouriteColor: 'purple'
};

const {favouriteColor: myFavouriteColor, name: {middleName: myMiddleName}} = user;

console.log(myMiddleName);

const friends = ['karim', 'rahim', 'Mahim'];

const [myBestFriend, , ] = friends;
console.log(myBestFriend);