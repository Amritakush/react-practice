// check even
// let arr = [1,2,3,29,54,87,95,33];

// function check(ele){
//     if(ele % 2 == 0){
//         console.log(ele);
//     }
// }

// arr.forEach((element) => {
//     check(element);
// });


//Factorial
// function factorial(n){
//     if(n == 0 || n == 1){
//         return 1;
//     }
//     return n * factorial(n - 1);
// }

// // Test
// let num = 5;
// console.log("Factorial of", num, "is:", factorial(num));


// Fibonacci
// function fibonacci(n){
//     if(n == 0){
//         return 0;
//     }
//     if(n == 1){
//         return 1;
//     }
//     return fibonacci(n - 1) + fibonacci(n - 2);
// }

// // Print first 10 fibonacci numbers
// for(let i = 0; i < 10; i++){
//     console.log(fibonacci(i));
// }

// const sales="Toyata";
// function Types(name){
//     return name==="Honda"?name:"Sorry";
// }

// const car={mycar:"saturn",getCar:Types("Honda"),special:sales};
// console.log(car.mycar);
// console.log(car.getCar);
// console.log(car.special);


// FOR IN LOOP...
const student={name:"Rom",age:21,hobby:"Cricket"};
for(const key in student){
    console.log(key,student[key]);
}

arr=[1,31,21,24,30];
for(const key in arr){
    console.log(arr[key]);
}

//FOR OF LOOP...
for(const char of "java"){
    console.log(char);
}
c=0;
for(const char of "java"){
    if(char=='a'||'i'||'o'||'u'||'e'){
       c++; 
    }
}
console.log(c);

const colors=["red","yellow","blue"];
for(const[index,color] of colors.enteries()){
    console.log(index,color);
}