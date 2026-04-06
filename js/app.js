// pegando o botão e criando um função
document.querySelector('#btn-resultado').addEventListener('click', () => {

    let totalMulher = 0;
    let totalHomem = 0;
    
    //estrutura para sortear 500 pessoas
    for(let i = 0; i < 500; i++){
        let pessoaSorteada = parseInt(Math.random()*2);
        console.log(pessoaSorteada);
        // verificando se é menininho ou menininha
        if(pessoaSorteada === 0){
            totalMulher++;
        } else {
            totalHomem++;
        }
    }

    // exibindo na página
    document.querySelector('#totHomem').textContent = totalHomem;
    document.querySelector('#totMulher').textContent = totalMulher;

    

})