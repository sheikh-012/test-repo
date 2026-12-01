// const url = "https://cat-fact.herokuapp.com/facts";
// const factpara = document.querySelectorAll("#fact");
// const btn = document.querySelector("#btn");
// // first formula
// const getfacts = async () => {
//     console.log("getting data ....");
//     let response = await fetch (url);
//     console.log(response);//json format
//     let data = await response.json();
//     factpara.innertext = data[1].text;
//     console.log(data);
// };
// // second formula

import getActiveUserNames from "./myfunctions/activeUser.js";

// import getActiveUserNames from "./myfunctions/activeUser";


// btn.addeventlistener("click" , getfacts);

let student = [10, 20, 30];

let total = student.reduce((sum, num) => {
  return sum + num;
}, 0);

console.log(total);
// 60
let rollnums = [1, 2, 3, 4];

let green = rollnums.filter((num) => num > 2);

console.log(green);
// [3, 4]

let numbers = [1, 2, 3];

let yellow = numbers.map((num) => num * 2);

console.log(yellow);
// [2, 4, 6]

// console.log("sheikh")
// setTimeout(() => {
//     console.log("zoha");
// }, 0);

// console.log("mohammad")

// console.log("start")
// Promise.resolve().then(() => {
//     console.log("Promise callback");
// });
// console.log("end")

//  console.log("ready")
// setTimeout(() => {
//     console.log("to");
// }, 5000);
// console.log("go")

// function uniqueValues [3,1,3,2,1] {
// return [...new set (arr)]; //set key means ky  jb bhi koi unique value ko dhundni ho tu set key word use krta set key hamesha new key word ky sth hi work krta hn
// console.log(uniqueValues[3,1,3,2,1]);
// };
function countWords(text) {
  let words = text.toLowerCase().match(/[a-z]+/g) || [];
  let result = {};
  for (let word of words) {
    if (result[word]) {
      result[word]++;
    } else {
      result[word] = 1;
    }
  }
  return result;
}

console.log(countWords("Hi, hi!, JS."));



async function fetchUsers() {
  return [
    { name: " Zoe ", active: true },
    { name: "Ana", active: true },
    { name: "Bob", active: false },
  ];
}
getActiveUserNames(fetchUsers).then((result) => console.log(result));

async function getuser(id) {
  try {
    const response = fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error("http error:" + (await response).status);
    }
    const user = fetch;
    response.json();

    return user;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
}
