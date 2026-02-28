// intead of using a new keyword to instantiate an object, you use a function or method
//  to do it for you

// Example: A cross platform app that runs on both IOS and Android

class IOSButton{
}

class AndroidButton{
}

// Without Factory 
const button1 = os ==='ios' ? new IOSButton(): new AndroidButton()
const button2 = os ==='ios' ? new IOSButton(): new AndroidButton() 
// we are doing a bunch of conditional checking to determine which button to show 



//with factory 
// We will create a subclass or function that wil determine which object to instantiate

class ButtonFactory{
    createButton(OS:string):IOSButton | AndroidButton{
        if (OS==='ios'){
            return new IOSButton();
        }
        return new AndroidButton();
    }
}
//  so instead of repeating same logic we use factory to determine which button should be 
// rendered
const factory = new ButtonFactory();
const btn1= factory.createButton(OS)
const btn2= factory.createButton(OS)