function displayTheRequestedField(person, field) {
  //code aqui
  return person[field];
}

const person = {
  name: "Lopes",
  idade: 21,
  trabalho: "Desenvolvedor",
};

console.log(displayTheRequestedField(person, "name"));

//não apague
module.exports = {
  displayTheRequestedField,
};
