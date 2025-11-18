// ? Generic Function

// const createArrayWithString = ( value: string) => [value];

// const createArrayWithNumber = (value: number) => [value];

// const createArrayWithObj = (value: { id: number; name: string}) => {
//     return [value];
// };

// create generic function----simple

const createArrayWithGeneric = <T>(value: T) => {
    return [value]
}


const arrString = createArrayWithGeneric('Apple')
const arrNumber = createArrayWithGeneric(12);
const arrObj = createArrayWithGeneric({
    id: 123, 
    name: "Next Level"
});

// ----------tuple----------
const createArrayWithTuple = ( param1: string, param2: number) => [param1, param2];

const createArrayTupleWithGeneric = <X,Y> (param1: X, param2: Y) => [param1, param2];

const rest1 = createArrayTupleWithGeneric('Nabila', false);
const res2 = createArrayTupleWithGeneric(2343, {name: 'Nawshin'});

// ---------generic with function-------------

const addStudentToCourse = <T> (studentInfo:T) =>{
    return{
        course: 'Next level',
        ...studentInfo
    }
}

const student1 = {
    id: 123,
    name: 'Nabila',
    hasPen: true,
};

const student2 = {
    id: 321,
    name: 'Nawshin',
    hasPen: true,
    isMarried: true,

};

const result = addStudentToCourse(student2);

console.log(result);