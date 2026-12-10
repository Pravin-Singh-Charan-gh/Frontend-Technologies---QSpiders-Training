let p1 = new Promise((resolve,reject)=>{
    let age = 20
    if(age>=18){
        resolve('You are eligible to vote')
    }
    else{
        reject('You cant vote')
    }
})

console.log(p1)
p1
    .then((result)=>console.log(result))
    .catch((result)=>console.log(result))
    .finally(()=>{
        console.log('YESSSSSSSSSsss')
    })