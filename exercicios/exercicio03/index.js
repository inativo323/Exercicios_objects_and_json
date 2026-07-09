function olderPerson(personOne, personTwo) {
    //code aqui
    // if (personOne.idade > personTwo.idade) {
    //     return personOne.name;
    // } else {
    //     return personTwo.name;
    // }

    // const value = personOne.idade > personTwo.idade ? personOne : PersonTwo;

    const value = personOne.idade > personTwo.idade ? personOne.idade : PersonTwo.idade;

    
    return value;
}

const personOne = {
    name: 'Tadeu',
    idade: 21,
}

const personTwo = {
    name: 'Larissa',
    idade: 18,
}

console.log(olderPerson(personOne, personTwo));

//não apague
module.exports = {
    olderPerson
}


