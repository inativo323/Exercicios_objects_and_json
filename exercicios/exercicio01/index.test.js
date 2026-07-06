const { assembleAnObject } = require("./index")

describe('Teste 01', () => {
    it('Deve retornar um objeto com o nome Tadeu e idade 21', () => {

        const result = assembleAnObject('Tadeu', 21);

        const expectResult = {
            nome: 'Tadeu',
            idade: 21,
        }

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar um objeto com o nome Matheus e idade 32', () => {

        const result = assembleAnObject('Matheus', 32);

        const expectResult = {
            nome: 'Matheus',
            idade: 32,
        }

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar um objeto com o nome Larissa e idade 18', () => {

        const result = assembleAnObject('Larissa', 18);

        const expectResult = {
            nome: 'Larissa',
            idade: 18,
        }

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar um objeto com o nome Maria e idade 74', () => {

        const result = assembleAnObject('Maria', 74);

        const expectResult = {
            nome: 'Maria',
            idade: 74,
        }

        expect(result).toEqual(expectResult);

    })
})