localStorage.setItem('Place','Pune')
localStorage.setItem('Place','Mumbai')
localStorage.setItem('job','Soldier')

let place = localStorage.getItem('Place')
console.log(place);

localStorage.removeItem('myCards')

localStorage.clear()