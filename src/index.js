import './assets/sass/styles.scss'; 
import 'normalize.css/normalize.css'; 

console.log("hello from webpack"); 

var student = require('./studentname'); 
var student1 = new student("Mohammed", "Farhat"); 

console.table([{ a: 1, b: 'Y' }, { a: 'Z', b: 2 }]); 

setTimeout(function(){alert("hello student!")}, 4000); 