const { olderPerson } = require("./index")

describe('Teste 03', () => {
    it('Deve retornar Tadeu', () => {

        const personOne = {
            name: 'Tadeu',
            idade: 21,
        }

        const personTwo = {
            name: 'Larissa',
            idade: 18,
        }

        const result = olderPerson(personOne, personTwo);

        const expectResult = 'Tadeu'

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar Maria', () => {

        const personOne = {
            name: 'Tadeu',
            idade: 21,
        }

        const personTwo = {
            name: 'Maria',
            idade: 78,
        }

        const result = olderPerson(personOne, personTwo);

        const expectResult = 'Maria'

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar José', () => {

        const personOne = {
            name: 'José',
            idade: 22,
        }

        const personTwo = {
            name: 'Ana',
            idade: 21,
        }

        const result = olderPerson(personOne, personTwo);

        const expectResult = 'José'

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar Mesma idade', () => {

        const personOne = {
            name: 'José',
            idade: 22,
        }

        const personTwo = {
            name: 'Ana',
            idade: 22,
        }

        const result = olderPerson(personOne, personTwo);

        const expectResult = 'Mesma idade'

        expect(result).toEqual(expectResult);

    })
})