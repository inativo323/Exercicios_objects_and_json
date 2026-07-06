const { displayTheRequestedField } = require("./index");

describe('Teste 02', () => {
    it('Deve retornar Tadeu', () => {

        const person = {
            name: 'Tadeu',
            idade: 21,
        }

        const result = displayTheRequestedField(person, 'name');

        const expectResult = 'Tadeu'

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar 21', () => {

        const person = {
            name: 'Tadeu',
            idade: 21,
        }

        const result = displayTheRequestedField(person, 'idade');

        const expectResult = 21

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar Desenvolvedor', () => {

        const person = {
            name: 'José',
            idade: 22,
            trabalho: 'Desenvolvedor'
        }

        const result = displayTheRequestedField(person, 'trabalho');

        const expectResult = 'Desenvolvedor'

        expect(result).toEqual(expectResult);

    })

    it('Deve retornar Masculino', () => {

        const person = {
            name: 'José',
            idade: 22,
            sexo: 'Masculino'
        }

        const result = displayTheRequestedField(person, 'sexo');

        const expectResult = 'Masculino'

        expect(result).toEqual(expectResult);

    })
})