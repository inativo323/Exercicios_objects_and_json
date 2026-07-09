function sumAges(people) {
    //code aqui

    const totalAge = people.reduce((value, user) => {
        return value + user.idade;
    }, 0);

   
    return totalAge;
}

const people = [
    {
        name: 'Matheus',
        idade: 21,
    },
    {
        name: 'Lopes',
        idade: 20,
    },
    {
        name: 'Larissa',
        idade: 18,
    },
    {
        name: 'Tadeu',
        idade: 53,
    },
]

console.log(sumAges(people));

//não apague
module.exports = {
    sumAges
}