export function getEmpresasComMaioresBaixas() {
  
  return cy.request({
      method: "GET",
      url: "https://scanner.tradingview.com/presets/BMFBOVESPA_percent_change_losers?label-product=right-hotlists",
    })
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.symbols).to.exist;
        expect(response.body.symbols.length).to.be.greaterThan(0);

        return response.body.symbols.map((item) => ({
          ticker: item.s.split(":")[1]
        }));
      });
}
