class Animal {
//    public name: string;
//     public  species: string;
//     public sound: string

    constructor(public name: string, public species: string,  public sound: string){
        this.name = name;
        this.species = species;
        this.sound = sound;
    }

    
makeSound(){
    console.log(`${this.name} is making sound ${this.sound}`);
}
};

const dog = new Animal('dogesh bhai', 'dog', 'Ghew, ghew'); 
const cat = new Animal('Cat bhai', 'cat', 'Mew Mew');

console.log(dog.name);
dog.species;

