/**
 * @author Gabriel Monteiro <gabrielmontsilva16@gmail.com>
 * @version 1.0.0
 * @since 1.0.0 (19/08/2025)
 * @param {number} peso - Peso da pessoa em (kg)
 * @param {number} altura - Altura da pessoa em (m)
 * @returns {number} O valor do IMC calculado
 * @throws {Error} Se o peso <= 0 ou >300
 * @throws {Error} Se a altura <=0 ou >2.50
 * 
 * @example
 * //Calcula o IMC para uma pessoa de 1.70m e 69kg
 * const resultado = calcularIMC(69, 1.70)
 */
export function calcularIMC(peso, altura){
//validações
    if(peso <=0){
        throw new Error('O peso deve ser maior que zero')
    }
    if(peso > 300){
        throw new Error('O peso deve ser menor que 300')
    }
    if(altura <= 0){
        throw new Error('A altura deve ser maior que 0')
    }
    if(altura > 2.50){
        throw new Error('A altura deve ser menor que 2.50')
    }
    let imc = peso / (altura * altura)
    return imc   
}
/**
 * Classifica o índice de massa corporal (IMC) em categorias de saúde
 * 
 * Esta função recebe um valor de IMC e o classifica em uma das categorias de peso estabeleciadas pela OMS
 * @author Gabriel <gabrielmontsilva16@gmail.com>
 * @version 1.0.0
 * @since 1.0.0 26/08/2025
 * @param {number} imc 
 * @returns {{texto: string, classe, string}} um objeto com a classificação do IMC
 * -'texto': A descrição da classificação
 * -'classe': Uma classe CSS para estilização
 * 
 * @example
 * //Classificação de um imc de 22.5
 * const resultado = classificarIMC(22.5)
 * console.log(resultado)
 * //Saída esperada: {text: 'Peso Normal','resultado-normal'}
 */
export function classificarIMC(imc){
    //Validação para garantir que o IMC é um número 
    //IsNaN - Not a Number
    // !== diferente de número 
    if(typeof imc!== 'number' || isNaN(imc)){
        throw new Error('O valor do IMC deve ser um número')
    }
    switch(true){
        case imc < 18.5:
            return {texto: 'Abaixo do Peso',
                    classe: 'resultado-abaixo'} //classe CSS
        
        case imc < 24.9:
            return {texto: 'Peso Normal',
                    classe: 'resultado-normal'}
        
        case imc < 29.9: 
            return {texto: 'SobrePeso', 
                    classe: 'resultado-sobrepeso'}

       case imc < 34.9:
            return{texto: 'Obeso grau I',
                   classe: 'resultado-obeso1'}

        case imc < 39.9:
            return{texto: 'Obeso grau II',
                    classe: 'resultado-obeso2'}
                    
       
            default: //else 
                 return{texto: 'Obeso grau III ou Mórbido',
                    classe: 'resultado-obeso3'}
    }
}
                


    


