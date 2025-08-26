import { calcularIMC, classificarIMC } from "./imc.js"

const from = document.getElementById('formIMC')
const resultado = document.getElementById('resultado')

//listener no submit do form
from.addEventListener('submit', (e) => {
    e.preventDefault() //evita o recarregamento do form
    const peso = document.getElementById('peso').value
    const altura = document.getElementById('altura').value
    try {
        const imc = calcularIMC(peso, altura)
        //desestruturação de objeto - object desustrcturing
        const {texto, classe} = classificarIMC(imc)
         resultado.textContent = `IMC: ${imc.toFixed(2)} - ${texto}`
         resultado.className = classe

    } catch (error) {
        resultado.textContent = `❌Erro: ${error.message}`
        resultado.className = 'resultado-erro'
    }
})

form.addEventListener('reset', () => {
    //limpando o conteúdo do resultado 
    resultado.textContent = ''
    resultado.className = ''
})