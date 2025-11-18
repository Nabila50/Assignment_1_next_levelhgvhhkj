// polymorphism: bohurupi

class Person{
    getSleep(){
        console.log(`I am a Normal Happy Person sleep for 8 hours`)
    }
}

class Student extends Person {
    getSleep(){

        console.log(`I am a student. I sleep 7 hours`);
    }
};

class NextLevelDevelopers extends Person {
    getSleep(){

        console.log(`I am next level developer. I sleep for 6 hours`);

    }
};

const getSleepingHours = (params: Person) =>{
    params.getSleep();
}

const person1 = new Person();
const person2 = new Student();
const person3 = new NextLevelDevelopers();

getSleepingHours(person3);

class Shape{

    getArea (): number{
        return 0;
    }
};

class Circle extends Shape{
    radius: number;

    constructor(radius: number){
        super();
        this.radius = radius
    }
    // area = pi*r*r

    getArea(radius: number): number {
        return Math.PI*this.radius*this.radius;
    }
};

class Rectangle extends Shape{
    // rectangle = height * width

    height: number;
    width: number;

    constructor(height: number, width: number){
        super();
        this.height = height;
        this.width= width;
    }
    getArea(): number {
        return this.height * this.width;
        
    }
};

const getArea = (param: Shape) => {
    console.log(param.getArea());
};

const Shape1 = new Shape()
const Shape2 = new Circle(10)
const Shape3 = new  Rectangle (10, 20)

getArea(Shape3)