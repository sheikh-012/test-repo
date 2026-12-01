//---------------------->Function<----------------------------//

function myfunction() {
  console.log("Bro Code");
  console.log("we are learning js:)");
}

myfunction();
myfunction();

//Function

function myfunction(msg, n) {
  //parameter -> input
  console.log(msg * n);
}
myfunction();
//Function

function sum(x, y) {
  console.log(x + y);
}
//Function -> 2 No,sum

function sum(x, y) {
  s = x + y;
  return s;
}

let val = sum(3, 4);
console.log(val);
//Function -> sum
function Sum(a, b) {
  return a + b;
}
//Function -> Multiplication
function mul(a, b) {
  return a * b;
}
//Function let practice Vowels counter
function countvowels(str) {
  let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }

 return count; 
}
//Function let practice Vowels counter But Change add arrow function
const countvow = (str) => {
   let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }

   return count; 
}

//------------------------>Array<----------------------------//

//arr.For each () call back
let arr = ["karachi" , "lahore" , "islamabad" ];

arr.forEach((val,idx,arr) =>  {
  console.log(val.toUpperCase(),idx,arr);

});


//num.for each () 
let nums = [52,38,43,69];

nums.forEach((num) => {
  console.log (num * num); 

});
//calcsquare function second option

let calcSquare = (num) => {
  console.log(num * num);

};
nums.forEach(calcSquare);


//arr.map (call back fnx (value,idx,array))

let newArr = nums.map((val) => {
  return val*8 ;
});
console.log(newArr);


// filter ()
let array = [1,2,3,4,5,6,7];

let evenArr = array.filter((val) => {
  return val % 2 === 0;
   
});
console.log (evenArr);
//Odd convert
let arrays = [1,2,3,4,5,6,7];

let OddArr = arrays.filter((val) => {
  return val % 2 !== 0;
   
});
console.log (OddArr);



// Reduce 
let alpha = [12,15,42,24];

const output = alpha.reduce ((res,curr) => {
     return res + curr ;

 });
 console.log (output)// 93
// yeh code hum use largest number ko find krna ky liya
let alphaa = [12,15,95,42,24];

const Output = alphaa.reduce ((res,curr) => {
     return res > curr ? res : curr; // 95 largest 
    //  return res < curr ? res : curr; //12 small

 });
 console.log (Output) // 95


 
// Let start practice 
let marks = [62,72,45,55,70,98];

let student = marks.filter((val) => {
  return val > 90;

});
console.log(student);//98 mtlb yeh practice thi 90 plus kisi topper ki percentage .


// let practices second zero arr ki value ko hamaein unlimit value bna ni hn.

let n = prompt("enter a number :");

let value = [];

for(let i=1;  i<=n; i++ ) {
  value[i-1] = i; // eg= i ki value ek hn tu //1(0),2(1),3(2),4(3)
}
   console.log(value);//unlimit count
//-------------------------------------
let sum = value.reduce ((res,curr) => {
     return res + curr ;
});
   
      // console.log(sum);// result 10 prompt[10] search kra tu [1,2,3,4,5,6,7,8,9,10]iska sum 55 aya 
//--------------------------------------
// second question ka console.log hn or upr wala first ky liya 
      console.log("sum =",sum)
let factorial = value.reduce ((res,curr) =>{
     return res * curr; 
});
    console.log("factorial =",factorial) // result iska (5)[1,2,3,4,5] sum = 15 -- factorial = 120