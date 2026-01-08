//Funções utilitárias
const obterElemento = (id) => document.getElementById(id);
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

//Funções puras
export const valorNegativo = (valor) => Number(valor) < 0;

export const atualizarInterface = (gastosPorCategoria) => {
    const categorias = gastosPorCategoria.categorias;

    //Programação Funcional: forEach para iterar e atualizar o DOM
    categorias.forEach(({ nome, valor }) => {
        const elemento = obterElemento(nome);
        if (elemento) {
            elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`;
        }
    });

    const elementoTotal = obterElemento("Total");
    if (elementoTotal) {
        elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`;
    }
};