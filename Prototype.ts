// Prototype is just a fancy word for clone
//  it is an alternative way to implement inheritance but instead of inheriting 
//  functionality from a class it comes from an object which has already been created
//  this creates a flat prototype chain that makes it much easier to share functionality
// between objects, especially in a dynamic language like JS


//  a object named zombie, this is our prototype
const zombie={
    eatBrains(){
        return 'yum';
    }
}

//  new object based on it which also has name
const chad= Object.create(zombie,{ name:{value: 'Chad'}})

// wont see the eatBrains method but it will still work cause js will go up the 
// prototype chain and look for the eatBrains method until it reaches the root to the parent 
// objects
console.log(chad)

console.log(chad.name)

console.log(chad.eatBrains()) 


// get the prototype from an object by using proto property
chad.__proto__;
//  but modern best practive
Object.getPrototypeOf(chad);




// When comes to classes in JS Prototype refers to its constructor and that means
//  that we can extend a class with additional functions if we want to but thats
//  considered a bad practice
// Array.prototype.bad=function(){
//     console.log('i ma bad')
// }