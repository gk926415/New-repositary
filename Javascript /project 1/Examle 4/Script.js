// How to create Function

// Default function

// function fun(){
// console.log("Welcome!!!")
//}

// fun() // calling



// Parameterized function

// function fun(name){
//     console.log("Hello "+ name)
// }

// fun("Govind")

// function fun(name){
//     return "Hello "+ name
// }

// const value=fun("Govind")
// console.log(value)



// Arrow Function(Most popular & easy function)

// syntax
// ()=>{}

// const result=(name)=>"Hello "+ name
// console.log(result("Govind"))



// Function with default set parameter

// function fun(name="Govind"){
    // return "Hello "+ name
// }
// console.log(fun("Sangam"))



// Anonymous function

// const result=function(name){
    // return "Hello "+ name
// }
// console.log(result("Vikash"))



// callback function

function user(name, callback){
    console.log(name)
    callback()
}
user("Vikash", ()=>console.log("Done"))