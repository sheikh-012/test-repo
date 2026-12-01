//async await >> promise chains >> callback hell
// CHAPTER ------->
//Synchronous means jb koi first work kr rha usky complete hona tk second value element work nh hogi// 'sync'  yani line sa work krti hn ??

// Asynchronous means  js kisi task ka wait kiya baghair doosra task perform kar skta hai // async mein chal raha ho , aur javascript doosra kaam bhi karti rahe.  

// start //

function sum (a , b) {
  console.log (a + b);
}

function calculator (a , b , sumcallback){
   sumcallback(a,b);
}
calculator(1,2,sum); //without any pyramid means () 

//NESTING means ek element ky undr dusri element likhna 
//means if value ky undr dusra variable likhna .

let age = 19;
if (age >= 18){
    if (age >= 60){
    console.log("senior");
    }else {
        console.log("middle");
    }
}   else{
    console.log("child")
}
// Nesting loop ka second option

for (let i=0 ; i<5; i++){
    let str = "";
 for (let j=0 ; j<5; j++){
     str = str + j ;
  }
  console.log(i,str); 
}

// practice Question
 function getdata (dataId , getnextdata){ // 2sec lyta hn
    setTimeout(()=>{
    console.log("data",dataId); 
    if (getnextdata){
       getnextdata();
    }
    },2000); // depend your work ky kitna dely krna hn 
 }
// call back hell this code names basically bhut ajeeb or deficult but work only simple
 getdata(1 ,()=>{
    console.log("getting data 2 ....");
   getdata(2 ,()=>{
    console.log("getting data 3 ....");
    getdata(3 ,()=>{
    console.log("getting data 4 ....");
     getdata(4); 
      });
    });
 });
 // ek solution ata hn callback hell ky consept ko set krna ky liya is called 'promise' key

 let promise =new Promise ((resolve,reject) => {
    console.log("i am a promise");
    resolve (123);
    reject("some error ocurred");
 });
 function getdata (dataId , getnextdata) {
  return new Promise((resolve , reject) => {
    setTimeout(() => {
        console.log("data" , dataId);
         resolve("success"); // resolve answer aiga
         reject("error") //issa error aiga 
        if (getnextdata) {
            getnextdata();
        }
    },5000);
  });  
}
