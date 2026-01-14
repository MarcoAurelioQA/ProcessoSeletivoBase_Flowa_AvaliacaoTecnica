class ValidarCincoMelhoresOfertasCompra {

  identificarCincoMelhoresOfertasCompra() {
   
    cy.get('@bookOrdens').then((book) => {

      expect(book).to.have.property('compras');
      expect(book.compras).to.be.an('array').and.not.be.empty;

    });
  };

  visualizarCincoMelhoresOfertasCompra() {

    cy.get('@bookOrdens').then((CincoMelhoresOfertasCompra) => {

      const OfertasCompra = CincoMelhoresOfertasCompra.compras.slice(0, 5);

      OfertasCompra.forEach((ordem, index) => {
        cy.log(`#${index + 1} ${ordem.symbol} | Preco: ${ordem.preco} | Qtde: ${ordem.quantidade}`);
      });
    });
  };

  validarCincoMelhoresOfertasCompra(){

    cy.get('@bookOrdens').then((CincoMelhoresOfertasCompra) => {
      for (let i = 0; i < CincoMelhoresOfertasCompra.length - 1; i++) {
        expect(CincoMelhoresOfertasCompra[i].preco).to.be.at.least(CincoMelhoresOfertasCompra[i + 1].preco);
      };
    });
  };
}

export default new ValidarCincoMelhoresOfertasCompra();