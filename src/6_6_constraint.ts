// ! What is constraint?
// constraint: strict rules deya

type Student = { id: number; name: string, dateOfBirth: string; class:number}

const addStudentToCourse = <T extends Student> (studentInfo:T) =>{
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

const student3 = {
    id: 12344,
    name: 'Sunny',
    hasWatch: true,
    dateOfBirth: '07-09-1991',
    class: 2

}

const result = addStudentToCourse(student3);

console.log(result);