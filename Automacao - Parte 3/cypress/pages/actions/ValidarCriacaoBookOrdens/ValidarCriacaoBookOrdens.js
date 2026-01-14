
  class ValidarCriacaoBookOrdens {

    constructor() {
      this.marketData = [];
      this.bookOrdens = {
        compras: [],
        vendas: []
      };
    };

    validarSeExisteMarketData() {
      cy.fixture('marketdata.json').then(json => {
        expect(json.marketdata).to.be.an('array').and.not.be.empty;
      });
    }

    validarCamposObrigatorios(json){
    
        const marketData = json.marketdata; 

        const camposObrigatorios = [
          'lado',
          'preco',
          'quantidade',
          'symbol'
        ];

        marketData.forEach((ordem, index) => {
          expect(ordem, `${index + 1}`).to.include.all.keys(camposObrigatorios);
        });

    };
    

    ValidarCriacaoBookOrdens() {
      expect(this.bookOrdens).to.have.property('compras');
      expect(this.bookOrdens).to.have.property('vendas');

      expect(this.bookOrdens.compras).to.be.an('array');
      expect(this.bookOrdens.vendas).to.be.an('array');

      this.bookOrdens.compras.forEach(ordem => {
        expect(ordem).to.have.all.keys('symbol', 'preco', 'quantidade');
      });

      this.bookOrdens.vendas.forEach(ordem => {
        expect(ordem).to.have.all.keys('symbol', 'preco', 'quantidade');
      });
    };

  };

export default new ValidarCriacaoBookOrdens();