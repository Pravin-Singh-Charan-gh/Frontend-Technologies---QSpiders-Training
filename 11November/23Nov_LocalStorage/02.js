let form = document.getElementById('form')
let username = document.getElementById('username')
let email = document.getElementById('email')
let password = document.getElementById('password')

let signup = document.getElementById('signup')
let login = document.getElementById('login')
let result = document.getElementById('result')

signup.addEventListener('click',()=>{
    localStorage.setItem('username',username.value)
    localStorage.setItem('email',email.value)
    localStorage.setItem('password',password.value)
})

login.addEventListener('click',(ev)=>{
    ev.preventDefault()
    if(username.value == localStorage.getItem('username') && password.value == localStorage.getItem('password')){
        result.textContent = 'Login Successful'
        result.style.color = 'green'
    }
    else{
        result.textContent = 'Invalid Credentials'
        result.style.color = 'red'
    }
})