function olderPerson(personOne, personTwo) {
    //code aqui
    // if (personOne.idade > personTwo.idade) {
    //     return personOne.name;
    // } else {
    //     return personTwo.name;
    // }

    // const value = personOne.idade > personTwo.idade ? personOne : PersonTwo;

    const personOld = personOne.idade > personTwo.idade ? personOne.name : personTwo.name;
    const value = personOne.idade === personTwo.idade ? "Mesma idade" : personOld;
    
    return value;
}

const personOne = {
    name: 'Tadeu',
    idade: 18,
}

const personTwo = {
    name: 'Larissa',
    idade: 16,
}

console.log(olderPerson(personOne, personTwo));

//não apague
module.exports = {
    olderPerson
}


