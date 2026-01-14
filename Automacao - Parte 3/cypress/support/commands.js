import 'cypress-file-upload';

Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
});

Cypress.Commands.add('criarBookOrdens', () => {

 cy.fixture("marketdata.json").then((json) => {

        const marketData = json.marketdata;

        const compras = marketData.filter(ordem => Number(ordem.lado) === 1)
          .map(ordem => ({symbol: ordem.symbol, preco: ordem.preco, quantidade: ordem.quantidade}))
          .sort((a, b) => b.preco - a.preco);

        const vendas = marketData
          .filter(ordem => Number(ordem.lado) === 2)
          .map(ordem => ({symbol: ordem.symbol, preco: ordem.preco, quantidade: ordem.quantidade}))
          .sort((a, b) => a.preco - b.preco);

        const bookOrdens = { compras, vendas };

        cy.writeFile('cypress/reports/book-ordens.json', bookOrdens);
        cy.wrap(bookOrdens).as('bookOrdens');
        cy.log(`🟢 Compras: ${compras.length}`);
        cy.log(`🔴 Vendas: ${vendas.length}`);
  });
});