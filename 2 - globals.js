console.log(__dirname)
console.log(__filename)

setInterval(() =>{
    console.log('Hello, world')
},1000)

console.log('Node Version: ', process.version);
console.log('PID: ', process.pid);

global.MyVar = "hello"; //can be used anywhere