//! ------------Nullable types----------------

const getUser = (input: string | null)=>{
    if(input){
        console.log(`from database: ${input}`)
    } else{
        console.log(`From DB: All User`)
    }
};

getUser(null);

//!----------------- unknown-----------------

const discountCalculator = (input: unknown) =>{

    if(typeof input  === 'number'){
        const discountedPrice = input*0.1;

        console.log(discountedPrice);
    } else if(typeof input === 'string'){
        const [discountedPrice] = input.split(" ")
        console.log(Number(discountedPrice)*0.1);
    } else{
        console.log('wrong input');
    }
}

discountCalculator(200)
discountCalculator('400 Tk')
discountCalculator(null)

// !------------Void----------------

const throwError = (msg: string): never=> {
    throw new Error(msg);

}

throwError('Error.....')