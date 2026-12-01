let marks = [97, 82, 75, 64, 36];
console.log (marks);
console.log (marks.length);//property


let heroes =["supermen" , "badmen", "spidermen" ];
console.log(heroes);

/** loop array **/
// for loop  
let Avengers =["supermen" , "badmen", "spidermen", "ironmen","hulk" ];

for(let idx = 1; idx <= Avengers.length; idx++){
    console.log( Avengers[idx -1]);
}

// for of
let movies =["new year" , "dilwale", "ready", "zombie"];
for( let movie of movies){
    console.log(movie);
}


/** loop array **/
// let practice average number niklna
let studentmarks=[94,83,71,22,64,82,47];

let sum =0; 

for (let val of studentmarks){
    sum +=val;
}
let avg = sum / studentmarks.length;
console.log(`avg studentmarks of the class = ${avg}`);



// let practice second kisi offer 10% off
let items = [250,600,450,320,200,101]
// first 
let i= 0;
for ( let val of items){
    console.log(`value at index ${i}= ${val}`);
    let offer = val/10;
    items[i] = items[i] - offer;
    console.log (`value after offer = ${items[i]}`)
    i++;
}

// second option 

for( let i = 0; i < items.length; i++){
    let offer = items [i] / 10;
    items[i] -= offer;
}
console.log (items);

// array method
// concat
let marvelhero = ["thor" ,"spiderman" , "hulk"];
let dchero = ["superman","batman"];
let pakistanhero = ["fahad","sheikh","ali"];

let hero =marvelhero.concat(dchero,pakistanhero);

console.log(hero);
// spread 
let spreadhero = [...marvelhero, ...dchero, ...pakistanhero]
// dono formula same 


// slice 
let arr =[1,2,3,4,5,6,7,8];
// arr.splice(2,2,101,102);
//Add Element
arr.splice(2,0,104,503);
//Delete Element
arr.splice(3,4, );


// let practice new array 
let companies=["Bloomberg","Microsoft","Uber","Google","Ibm"];
//Remove First element
companies.shift();
//Replacement Uber sa Ola
companies.splice(1,1, "Ola")
//Add Amazon end
companies.push("Amazon")
// Function 




