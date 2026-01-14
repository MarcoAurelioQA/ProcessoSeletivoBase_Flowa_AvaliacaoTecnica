class ValidarCincoPioresOfertasVenda {

  identificarCincoPioresOfertasVenda() {
   
    cy.get('@bookOrdens').then((book) => {

      expect(book).to.have.property('vendas');
      expect(book.vendas).to.be.an('array').and.not.be.empty;

    });
  };

  visualizarCincoPioresOfertasVenda() {

    return cy.get('@bookOrdens').then((CincoPioresOfertasVenda) => {
      const cincoPioresOfertas = CincoPioresOfertasVenda.vendas.slice(-5);
      
      cy.log('5 piores ofertas de Venda');
      
      cincoPioresOfertas.forEach((ordem, index) => {
        cy.log(` #${index + 1} ${ordem.symbol} | Preço: ${ordem.preco} | Qtde: ${ordem.quantidade}`);
      });
    });
  };

   ValidarCincoPioresOfertasVenda(){

    return cy.get('@bookOrdens').then((CincoPioresOfertasVenda) => {

      const cincoPioresOfertas = CincoPioresOfertasVenda.vendas.slice(-5);
        for (let i = 0; i < cincoPioresOfertas.length - 1; i++) {
          expect(cincoPioresOfertas[i].preco).to.be.at.most(cincoPioresOfertas[i + 1].preco);
        }
      });
  };
}

export default new ValidarCincoPioresOfertasVenda();