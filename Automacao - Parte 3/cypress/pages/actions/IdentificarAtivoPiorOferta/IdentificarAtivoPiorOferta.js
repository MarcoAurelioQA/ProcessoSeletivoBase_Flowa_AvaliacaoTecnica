class IdentificarAtivoPiorOferta {

  // Ativo pior Compra
  analisarOfertasCompraNoBook() {
    return cy.get('@bookOrdens').then((book) => {
      expect(book.compras).to.be.an('array').and.not.be.empty;
    });
  };

  identificarAtivoMenorPrecoCompra() {
    return cy.get('@bookOrdens').then((book) => {
      let piorOferta = book.compras[0];
      
      book.compras.forEach(oferta => {
        if (oferta.preco < piorOferta.preco) {
          piorOferta = oferta;
        }
      });

      cy.wrap(piorOferta).as('ativoPiorCompra');
      cy.log(`Ativo com menor preço de compra: ${piorOferta.symbol} - R$ ${piorOferta.preco}`);
      
      book.compras.forEach(oferta => {
        expect(piorOferta.preco).to.be.at.most(oferta.preco);
      });
    });
  };

  apresentarPiorOfertaCompra() {
    
    return cy.get('@ativoPiorCompra').then((oferta) => {
      cy.log('PIOR OFERTA DE COMPRA');
      cy.log(`${oferta.symbol} | Preco: ${oferta.preco} | Qtde: ${oferta.quantidade}`);
      
      expect(oferta.symbol).to.be.a('string').and.not.be.empty;
      expect(oferta.preco).to.be.a('number').and.be.greaterThan(0);
      expect(oferta.quantidade).to.be.a('number').and.be.greaterThan(0);
    });
  };


  // Ativo pior Venda
  analisarOfertasVendaNoBook() {
    return cy.get('@bookOrdens').then((book) => {
      expect(book.vendas).to.be.an('array').and.not.be.empty;
    });
  };

  identificarAtivoMaiorPrecoVenda() {
    return cy.get('@bookOrdens').then((book) => {
      let piorOferta = book.vendas[0];
      
      book.vendas.forEach(oferta => {
        if (oferta.preco > piorOferta.preco) {
          piorOferta = oferta;
        }
      });

      cy.wrap(piorOferta).as('ativoPiorVenda');
      cy.log(`Ativo com maior preço de venda: ${piorOferta.symbol} - R$ ${piorOferta.preco}`);
      
      book.vendas.forEach(oferta => {
        expect(piorOferta.preco).to.be.at.least(oferta.preco);
      });
    });
  };
  
  apresentarPiorOfertaVenda() {
    return cy.get('@ativoPiorVenda').then((oferta) => {
      cy.log('PIOR OFERTA DE VENDA');
      cy.log(`${oferta.symbol} | Preco: ${oferta.preco} | Qtde: ${oferta.quantidade}`);
      
      expect(oferta.symbol).to.be.a('string').and.not.be.empty;
      expect(oferta.preco).to.be.a('number').and.be.greaterThan(0);
      expect(oferta.quantidade).to.be.a('number').and.be.greaterThan(0);
    });
  };
  
}

export default new IdentificarAtivoPiorOferta();