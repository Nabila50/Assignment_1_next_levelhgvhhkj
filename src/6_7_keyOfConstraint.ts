// Key Of : type of operator

type RichPeopleVehicles = {
    car: string;
    bike: string;
    cng: string;
};

type MyVehicles1 = 'bike' | 'car' | 'cng';
type myVehicles2 = keyof RichPeopleVehicles;

// const myVehicle: myVehicles2 ='ship';

type User = {
    id: number;
    name: string;
}

const user = {
    id: 222,
    name: 'Nabila',
    address: {
        city: "jashore",
    },
};


// const myId = user['id];

    const myId = user.id;
    const myName = user['name'];
    const address = user["address"];

    console.log({ myId, myName, address});

    const getPropertyFromObj = <X> (obj: X, key: keyof X )=>{
        return obj[key];
    }

    const result1 = getPropertyFromObj(user, 'name');

    const product = {
        brand: 'HP'
    }

    const result2 = getPropertyFromObj(product, 'brand');

    console.log(result1, result2);