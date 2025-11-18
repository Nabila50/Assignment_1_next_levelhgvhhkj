class Parent {
  name: string;
  age: number;
  address: string;

  constructor(name: string, age: number, address: string) {
    this.name = name;
    this.age = age;
    this.address = address;
  }

   getSleep(numOfHours: number) {
    console.log(`${this.name} ${numOfHours} Enlsfjlfskdfksf`);
  }

}

// -----------For Student-----------

class Student extends Parent{
   
  
}

const student1 = new Student(`Mr. fakibaz`, 18, "Bangladesh");

// For teacher

class Teacher extends Parent {
   
  designation: string;

  constructor(name:string, age:number, address: string,  designation: string) {
    super(name, age, address)
 
    this.designation = designation;
  }

  takeClass(numOfClass: number) {
    console.log(`${this.name} ${numOfClass} ghonta class nei`);
  }
}

const teacher1 = new Teacher(
  "Smart Teacher",
  25,
  "Bangladesh",
  "Senior teacher"
);
teacher1.takeClass(4);



student1.getSleep(15);
