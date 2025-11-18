// OOP: instance of type guard / type narrowing

class Person{
    constructor(name: string){
        this.name = name;
    }

    
    getSleep(numOfhours: number){
        console.log(`${this.name} doinik ${numOfhours} ghonta study kore`)
    }
}


class Student extends Person{
    constructor(name: string) {
        super(name);

    };

    doStudy(numOfhours: number){
        console.log(`${this.name} doinik ${numOfhours} ghonta study kore`)
    }
   
};

class Teacher extends Person{
    constructor(name: string){
        super(name);
    }

    takeClass(numOfhours: number){
        console.lof(`${this.name} doinik ${numOfhours} ghonta study kore`)
    }
};

const getUserInfo = (User: Person) =>{
    if(user instanceof Student){
        User.doStudy(100)
    }else if(User instanceof Teacher){
        else{
            User.getSleep(15);
        }
    }
};

const student1 = new Student('mr.student');
const teacher = new Teacher('mr.student');