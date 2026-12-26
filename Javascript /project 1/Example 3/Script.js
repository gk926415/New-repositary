// Conditional Statement

// 1. if condition

// syntax of if condition
// if (condition){
//     // statements
// }

// let age = 18;
// if (age=18){
//     console.log("Vote")
// }

// 2. if-else condition
// Syntax

// if (condition){
//     statements
// } else {
//     statements
// }

// let age = 15;
// if (age>=18){
//     console.log("Vote")
// } else {
//     console.log("Not Vote")
// }



// 3. if-else-if condition

// let marks = 80;
// if (marks >= 90){
//     console.log("Grade A")
// } else if (marks >= 60) {
//     console.log("Grade B")
// } else if (marks >= 33){
//     console.log("Grade C")
// } else {
//     console.log("Failed")
// }



// 4. Switch case

// let day = 4;
// switch(day){
//     case 1:
//         console.log("Monday")
//         break
//     case 2:
//         console.log("Tuesday")
//         break
//     case 3:
//         console.log("Wednessday")
//         break
//     case 4:
//         console.log("Thirday")
//         break
//     case 5:
//         console.log("Friday")
//         break
//     case 6:
//         console.log("Saterday")
//         break
//     case 7:
//         console.log("Sunday")
//     default:
//         console.log("Wrong Keys")
// }



// Looping Statements 

// for loop

// Syntax
// for(start; condition; incr/decr){
//     statements of for loop
// }


// for(let i=1; i<=10; ++i){
//     console.log(i)
// }


// while loop

// while(condition){
//     // statement
//     // incr/decr
// }

// let i=1;
// while(i<=6){
//     console.log(i)
//     i++
// }


// do while loop

// do{
//     // statement
//     // incr/decr
// }while(condition);

// let start=1
// do{
//     console.log(start)
//     start++
// }while(start<=8)


// Jumping Statement
// break

// for(let i=1; i<=10; ++i){
//     if(i==6){
//         break
//     }
//     console.log(i)
// }

// // continue

// for(let i=1; i<=10; ++i){
//     if(i==6){
//         continue
//     }
//     console.log(i)
// }

// return

function checkNum(num){
    if(num>0){
        return "Positive"
    } else if(num==0){
        return "Equal to Zero"
    }
    return "Negative"
}

const result=checkNum(5)
console.log(result)