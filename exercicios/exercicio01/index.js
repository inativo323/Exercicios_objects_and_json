function assembleAnObject(name, age) {
    //code aqui
   const data = {
    nome: name,
    idade: age,
   } 

   return data;
}

console.log(assembleAnObject());

//não apague
module.exports = {
    assembleAnObject
}