// Array methods
// push method

let arry = [4,6,9,8,3,10];
//  arry.push(10);
//  console.log(arry);

 //pop
 
//  arry.pop();
//  console.log(arry);

 //unshift

//   arry.unshift(6);
//  console.log(arry);

//shift

// arry.shift();
//  console.log(arry);

 // find

//  let find = arry.find ((num) => {
//     if(num*3==9)
//         return num;
//  })
//  console.log(find);

 //filter

//   let filter = arry.filter ((num) => {
//     if(num%2==0)
//         return num;
//  })
//  console.log(filter);

//map
// let filter = arry.map ((num) => {

//         return num+1;
//  })
//  console.log(filter);

// slice
//  let slce =arry.slice(2,1);
//  console.log(slce)
// console.log(arry)

// splice

//  let slce =arry.splice(2,0,626,255,356);
//  console.log(slce)
// console.log(arry)
// flat
try{
 let array=[12,13,17,[1,2,3,[551,661,771],4,5,6],18,19]
let arru = array.flat(); 
let arru1= arru.flat();


}
catch (error){
console.log(error)
}

// //uppercase krne ka 
// const arr=["rohit","jay","manish"]
// const capital = arr.map(w=>(w.charAt(0).toUpperCase())+w.slice(1))
// console.log(capital)

// arrow function
let ramu = (a,b)=>{
   return a+b;
}

   console.log(ramu(2,3))
