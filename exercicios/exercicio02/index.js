function displayTheRequestedField(person,field) {
  //code aqui
  return person[field];

  // retorna o que for pedido no conole 
}

const person = {
  name: "Lopes",
  idade: 21,
  trabalho: "Desenvolvedor",
};

console.log(displayTheRequestedField(person, "trabalho"));

//não apague
module.exports = {
  displayTheRequestedField,
};
