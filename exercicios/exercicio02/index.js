function displayTheRequestedField(person, field) {
  //code aqui
  return person.name;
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
