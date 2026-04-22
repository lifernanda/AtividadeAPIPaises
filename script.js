const inputPais = document.getElementById('input-Pais');
const botao = document.getElementById('btn-Buscar');
const resultado = document.getElementById('resultado')


async function buscarPais(){
    resultado.innerHTML = `<p>Carregando...</p>`
    const nomePais = inputPais.value.trim();

    if(nomePais === ''){
        resultado.innerHTML = '<p>Digite um País</p>';
        return;
    }
    
    try{
        const resposta = await fetch(`https://restcountries.com/v3.1/name/${nomePais}`);
    
        if(!resposta.ok){
            throw new Error ('Erro de requisição');
        }

        const dados = await resposta.json();
        const pais = dados[0];

        resultado.innerHTML =`
         <h2>${pais.name.common}</h2> <img src="${pais.flags.png}" width="150"> 
        <p><strong>Capital:</strong> ${pais.capital ? pais.capital[0] : 'N/A'}</p> <p><strong>Região:</strong> ${pais.region}</p> 
        <p><strong>População:</strong> ${pais.population.toLocaleString()}</p> 
        `;    
    }
    catch (erro){
        resultado.innerHTML = '<p>País não encontrado</p>'
    }
}
botao.addEventListener('click', buscarPais);