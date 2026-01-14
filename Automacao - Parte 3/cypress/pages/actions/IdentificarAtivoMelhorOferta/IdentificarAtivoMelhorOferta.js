class IdentificarAtivoMelhorOferta {
  
  
  // Ativo melhor Compra
  analisarOfertasCompraNoBook() {
    return cy.get('@bookOrdens').then((book) => {
      expect(book.compras).to.be.an('array').and.not.be.empty;
    });
  }

  identificarAtivoMaiorPrecoCompra() {
    return cy.get('@bookOrdens').then((book) => {
      const melhorOferta = book.compras[0];
      
      book.compras.forEach(oferta => {
        if (oferta.preco > melhorOferta.preco) {
          melhorOferta = oferta;
        }
      });

      cy.wrap(melhorOferta).as('ativoMelhorCompra');
      cy.log(`Ativo com maior preço de compra: ${melhorOferta.symbol} - R$ ${melhorOferta.preco}`);
      
      book.compras.forEach(oferta => {
        expect(melhorOferta.preco).to.be.at.least(oferta.preco);
      });
    });
  }

  apresentarMelhorOfertaCompra() {
    
    return cy.get('@ativoMelhorCompra').then((oferta) => {
      cy.log('MELHOR OFERTA DE COMPRA');
      cy.log(`${oferta.symbol} | Preco: ${oferta.preco} | Qtde: ${oferta.quantidade}`);
      
      expect(oferta.symbol).to.be.a('string').and.not.be.empty;
      expect(oferta.preco).to.be.a('number').and.be.greaterThan(0);
      expect(oferta.quantidade).to.be.a('number').and.be.greaterThan(0);
    });
  }


  // Ativo melhor Venda
  analisarOfertasVendaNoBook() {
    return cy.get('@bookOrdens').then((book) => {
      expect(book.vendas).to.be.an('array').and.not.be.empty;
    });
  }

  identificarAtivoMenorPrecoVenda() {
    return cy.get('@bookOrdens').then((book) => {
      let melhorOferta = book.vendas[0];
      
      book.vendas.forEach(oferta => {
        if (oferta.preco < melhorOferta.preco) {
          melhorOferta = oferta;
        }
      });

      cy.wrap(melhorOferta).as('ativoMelhorVenda');
      cy.log(`Ativo com menor preço de venda: ${melhorOferta.symbol} - R$ ${melhorOferta.preco}`);
      
      book.vendas.forEach(oferta => {
        expect(melhorOferta.preco).to.be.at.most(oferta.preco);
      });
    });
  }
  
  apresentarMelhorOfertaVenda() {
    return cy.get('@ativoMelhorVenda').then((oferta) => {
      cy.log('MELHOR OFERTA DE VENDA');
      cy.log(`${oferta.symbol} | Preco: ${oferta.preco} | Qtde: ${oferta.quantidade}`);
      
      expect(oferta.symbol).to.be.a('string').and.not.be.empty;
      expect(oferta.preco).to.be.a('number').and.be.greaterThan(0);
      expect(oferta.quantidade).to.be.a('number').and.be.greaterThan(0);
    });
  }

}

export default new IdentificarAtivoMelhorOferta();