const users=[
    {
        id:1,
        name:"Govind",
        email:"govind@gmail.com"
    },
    {
        id:2,
        name:"Mukesh",
        email:"mukesh@gmail.com"
    },
    {
        id:3,
        name:"Vikash",
        email:"vikash@gmail.com"
    },
    {
        id:4,
        name:"Sangam",
        email:"sangam@gmail.com"
    },
]
// users.forEach(user=>console.log(user))

// users.forEach(user=>console.log(user.id))
// users.forEach(user=>console.log(user.name))
// users.forEach(user=>console.log(user.email))

// Map(). ---> Transform Data

// const uppercaseValue=users.map(u=>u.name.toLocaleUpperCase())
// console.log(uppercaseValue)


// Filter(). ==> Filtering Data

const filterValue=users.filter(user=>user.name==="Govind")
console.log(filterValue)