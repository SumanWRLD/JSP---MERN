import mul from "./two.js"
import {div,sub} from "./two.js"

function sum(a,b){
    let res = a+b ;
    console.log(`${a} + ${b} = ${res}`);
    mul(res,b) ;
    div(res,b) ;
    sub(res,b) ;
}

sum(10,2) ;