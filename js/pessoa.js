
const pessoas = ['Valéria', 'Sandra', 'Suzana', 'Cayre', 'Ana', 'Tati', 'Rosangela', 'Lúcia', 'Mariana', 'Iara'];

document.querySelector('#btn-sortear').addEventListener('click', () => {
    const pessoaSorteada = parseInt(Math.random()*10);
    document.querySelector('#elPessoa').textContent = pessoas[pessoaSorteada];
    document.querySelector('#pessoasSorteadas').textContent += `${pessoas[pessoaSorteada]} `;
})