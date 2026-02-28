//Singleton is a type of class which can only be instanciated ONCE
// a singleton class called settings to represent a global app settings data
class Settings{

    static instance: Settings;
    public readonly mode ="dark";

    // prevent new with private constructor (make constructor private so it cant be 
    // instanciated with a new keyword)
    private constructor(){


    }

    // getInstance method to check if the instance is already created and that ensures 
    // only one object can be created
    static getInstance(): Settings{
        if(!Settings.instance){
            Settings.instance= new Settings();
        }
        return Settings.instance;
    }
}

const settings= Settings.getInstance();

 
