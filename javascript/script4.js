// inhertate Class parent Class chlid ky extend krly
class parent {
    hello(){
        console.log("hello");
    }
}

class Child extends parent{}

let obj = new Child();

// Second Section 

class person {
    eat() {
      console.log("eat");
    } 

    sleep() {
        console.log("sleep");
    }

    work() {
        console.log ("do nothing");
    }
}

class engineer extends person {
 work(){
    console.log("solve problem , build something");
 }
}

class Doctor extends person{
    work() {
        console.log("treat patients");
    }
}
let shradhaobj = new engineer(); 

// constructor ka formula

class person {
    constructor (name){
        this.species = "homo sapiens";
        this.name = name;
    }
    eat() {
      console.log("eat");
    } 

    sleep() {
        console.log("sleep");
    }

    work() {
        console.log ("do nothing");
    }
}

class engineer extends person {
    constructor (name){
    super(name);//to invoke parent class constructor
    }
 work(){
    super.eat();//kbhi constructor ka element work nh krta jb tk super key word ky throw usko access krna prhta hn 
    console.log("solve problem , build something");
 }
}

class Doctor extends person{
    work() {
        console.log("treat patients");
    }
}
 let engobj = new engineer(""); 
// interview meh method over writhing kiya hoti hn inherating kiya hoti hn extends key word kis ky liya use hota hn.

// Practice Task 
let data = "secret information";

class User {
    constructor(name,email) {
        this.name = name ;
        this.email = email;
    }

    viewData() {
        console.log ("data =" , data);
    }
}

const student1 = new User("Sheikh","abc@email.com");
const student2 = new User("Zoha","def@email.com");

// Next Example :

let teacher1 = new User ("teacher","teacher@email.com")

// Practice second task Script first practice ki same hi hn but second question solve ky liya new class ky tareeqa sa work krna ho 

class admin extends User {
    editdata()  {
     data = "same new value";
    }
}

// let admin1 = new admin("admin","admin@email.com")

// Error Handing             Formula 
                                      
                            //|try{
                            //|  .. normal code
                            //|}
let a = 5;                  //| catch(err) {//err is error obj        
let b = 10;                 //|  handling error                 
console.log ("a =", a);     //| }              
console.log ("b =", b);                          
console.log ("a+b =",a + b);     
try{
   console.log("a+b =" , a + c);//error 
} catch(err) {                   // catch block ka work hota hn error handling.
   console.log(err); 
}

console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
console.log ("a+b =",a + b);
