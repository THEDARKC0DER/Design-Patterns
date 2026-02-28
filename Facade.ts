// Facade is our first structural pattern
// Facade is the face of a building 
// Facade is a simplified API to hide other low level details in your codebase
// Like Jquery is an example of a facade for the low level JS features

class PlumbingSystem{
    // low level access to plumbing system
    setPressure(v:number){}
    turnOn(){}
    turnOff(){}
}
class ElectricalSystem{
    //low level access to electrical system
    setVoltage(v:number){}
    turnOn(){}
    turnOff(){}
}

// a facade class that contains the low level systems as dependancies
// but simplifies their operation
class House {
    private plumbing = new PlumbingSystem()
    private electrical = new ElectricalSystem()

    //combined all the elec and plumbing detials into a single method so the 
    // user can simply turn them on or off
    public turnOnSystems(){
        this.electrical.setVoltage(120)
        this.electrical.turnOn()
        this.plumbing.setPressure(500)
        this.plumbing.turnOn()
    }

    public shutDown(){
        this.electrical.turnOff()
        this.plumbing.turnOff()

    }
} 


const client =new House()
client.turnOnSystems()
client.shutDown()