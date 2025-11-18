//   ?: Ternary operator: decision making
//   ??: nullish coalescing operator
//   ?. optional chaining


const userAge = 21

const biyerJnnoEligible = (age: number) =>{
//     i

// use ternary operator

const result = age >= 21 ? 'You are eligible' : 'You are not eligible'

console.log(result);
}

biyerJnnoEligible(30);

// nullish coalescing operator----> it is work on null or undefined value

const userTheme = null;

const selectedTheme = userTheme ?? 'Light Theme';

console.log(selectedTheme);


const isAuthenticated = '';

const resultWithTernary = isAuthenticated ? isAuthenticated: 'You are guest !';

const resultWithNulish = isAuthenticated ?? 'You are guest!';

console.log({ resultWithTernary}, { resultWithNulish});

// Optional chainning

const user:{
    address: {
        city: string;
        town: string;
        postalCode?: string;
    }
} = {
    address: {
        city: 'Dhaka',
        town: 'Banani',
    }
}

const postalCode = user?.address?.postalCode;

console.log(postalCode);