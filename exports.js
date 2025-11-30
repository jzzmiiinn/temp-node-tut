const SayHi = (name) => {
    console.log(`Hey there, ${name}`)
}

function add(a,b) {
    return a+b;
}

function multiply(a,b){
    return a*b;
}

module.exports = {
    SayHi, 
    add, 
    multiply
};