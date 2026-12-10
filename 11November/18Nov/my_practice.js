let p1 = {
    firtName : 'Pravin Singh',
    lastName : 'Charan'
}
let p2 = {
    firtName : 'Puran Singh',
    lastName : 'Charan'
}

function print(city,state){
    console.log(this.firtName+" "+this.lastName+` from ${city}, ${state}`);
}

// print.call(p1,'Pune','Maharashtra')
// print.call(p2,'Udaipur','Rajasthan')


// print.apply(p1,['Pune','Maharashtra'])
// print.apply(p1,['Udaipur','Rajasthan'])

let res = print.bind(p1)
console.log(res)
res('Pune','Maharashtra')