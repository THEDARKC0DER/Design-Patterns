// before builder
// imagine you are running a hotdog stand and the customer needs to tell you 
// everything they need in a constructor, that works but its hard to keep track of
// class Hotdog {
//     constructor(
//         public bun: string,
//         public ketchup: boolean,
//         public mustard: boolean,
//         public kraut: boolean,
//     ){}
// }
// new Hotdog('wheat',false,true, true);


// With the builder pattern we create the object step by step using methods rather than
//  the constructor and we can deegate the building logic to an etirely diff class
class Hotdog{
    constructor(
        public bun: string,   
    ){}
    
    private ketchup= false;
    private mustard=false;
    private kraut=false;
    addKetchup(){
        this.ketchup=true;
        // in js we will have each method return this which will be a reference to the 
        //  object instance that allows us to implement method chaining
        // (Return the object)
        return this
    }
    addMustard(){
        this.mustard=true;
        return this
    }
    addKraut(){
        this.kraut=true;
        return this
    }
   
}

// instancetiate an object and chain methods to it but always get the object as the return value
const myLunch = new Hotdog('gluten free')
myLunch.addKetchup().addMustard().addKraut()