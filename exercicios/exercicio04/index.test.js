const { sumAges } = require("./index")

describe('Exercício 04', () => {
    it('Deve retornar 50', () => {

        const people = [
            {
                name: 'Larissa',
                idade: 25,
            },
            {
                name: 'Matheus',
                idade: 10,
            },
            {
                name: 'Isa',
                idade: 15,
            },
        ]

        const result = sumAges(people);

        const expectResult = 50;

        expect(result).toBe(expectResult)

    })

    it('Deve retornar 100', () => {

        const people = [
            {
                name: 'Larissa',
                idade: 25,
            },
            {
                name: 'Matheus',
                idade: 25,
            },
            {
                name: 'Lopes',
                idade: 21,
            },
            {
                name: 'Irineu',
                idade: 29,
            }
        ]

        const result = sumAges(people);

        const expectResult = 100;

        expect(result).toBe(expectResult)

    })

    it('Deve retornar 101', () => {

        const people = [
            {
                name: 'Larissa',
                idade: 11,
            },
            {
                name: 'Matheus',
                idade: 13,
            },
            {
                name: 'Lopes',
                idade: 11,
            },
            {
                name: 'Irineu',
                idade: 23,
            },
            {
                name: 'Irineu',
                idade: 43,
            }
        ]

        const result = sumAges(people);

        const expectResult = 101;

        expect(result).toBe(expectResult)

    })

    it('Deve retornar 0', () => {

        const people = []

        const result = sumAges(people);

        const expectResult = 0;

        expect(result).toBe(expectResult)

    })
})