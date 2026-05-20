//primeira variavel adiciona a id titulo da tag titulo
let titulo = document.getElementById('titulo');
//segunda variavel adiciona o id do botao
let botao = document.getElementById('meubotao');
//terceira variavel adiciona o id conteudo
let conteudo = document.getElementById('conteudo');
//adicionar conteudo da tag h1
titulo.textContent = "titulo modificado";
//clique do botao adiciona o comando
botao.addEventListener("click", function(){
    conteudo.textContent = "O botão foi clicado!";
});
//adicionando a classe do paragrafo do id conteudo
    conteudo.classList.add('conteudoClasse');
//adicionando a classe do  titulo com id titulo
    titulo.classList.add('tituloClasse');