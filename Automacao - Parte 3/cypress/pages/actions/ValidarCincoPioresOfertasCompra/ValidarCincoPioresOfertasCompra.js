class ValidarCincoPioresOfertasCompra {

  identificarCincoPioresOfertasCompra() {
   
    cy.get('@bookOrdens').then((book) => {

      expect(book).to.have.property('compras');
      expect(book.compras).to.be.an('array').and.not.be.empty;

    });
  };

  visualizarCincoPioresOfertasCompra() {

    return cy.get('@bookOrdens').then((CincoPioresOfertasCompra) => {
      const cincoPioresOfertas = CincoPioresOfertasCompra.compras.slice(-5);
      
      cy.log('5 piores ofertas de compra');
      
      cincoPioresOfertas.forEach((ordem, index) => {
        cy.log(` #${index + 1} ${ordem.symbol} | Preço: ${ordem.preco} | Qtde: ${ordem.quantidade}`);
      });
    });
  };

   ValidarCincoPioresOfertasCompra(){

    return cy.get('@bookOrdens').then((CincoPioresOfertasCompra) => {

      const cincoPioresOfertas = CincoPioresOfertasCompra.compras.slice(-5);
        for (let i = 0; i < cincoPioresOfertas.length - 1; i++) {
          expect(cincoPioresOfertas[i].preco).to.be.at.least(cincoPioresOfertas[i + 1].preco);
        }
      });
  };
}

export default new ValidarCincoPioresOfertasCompra();