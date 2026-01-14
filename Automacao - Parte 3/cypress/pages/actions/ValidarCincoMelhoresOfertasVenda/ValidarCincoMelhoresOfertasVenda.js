class ValidarCincoMelhoresOfertasVenda {

  identificarCincoMelhoresOfertasVenda() {
   
    cy.get('@bookOrdens').then((book) => {

      expect(book).to.have.property('vendas');
      expect(book.vendas).to.be.an('array').and.not.be.empty;

    });
  };

  visualizarCincoMelhoresOfertasVenda() {

    cy.get('@bookOrdens').then((CincoMelhoresOfertasVenda) => {
      const OfertasVenda = CincoMelhoresOfertasVenda.vendas.slice(0, 5);
      OfertasVenda.forEach((ordem, index) => {
        cy.log(`#${index + 1} | ${ordem.symbol} | Preco: ${ordem.preco} | Qtde: ${ordem.quantidade}`);
      });
    });
  };

  validarCincoMelhoresOfertasVenda(){

    cy.get('@bookOrdens').then((CincoMelhoresOfertasVenda) => {
      for (let i = 0; i < CincoMelhoresOfertasVenda.length - 1; i++) {
        expect(CincoMelhoresOfertasVenda[i].preco).to.be.at.most(CincoMelhoresOfertasVenda[i + 1].preco);
      };
    });
  };
}

export default new ValidarCincoMelhoresOfertasVenda();