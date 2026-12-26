const users=["Govind","Mukesh","Vikash","Sangam"]

// ForEach --> Loop(Printing Data)
// users.forEach(user=>console.log(user))

// // Map() --> Transform Data
// const upperCaseUserValue=users.map(u=>u.toLocaleUpperCase())
// console.log(upperCaseUserValue)

const filteredValue=users.filter(u=>u==="Vikash")
console.log(filteredValue)