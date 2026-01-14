import ValidarCriacaoBookOrdens from '../pages/actions/ValidarCriacaoBookOrdens/ValidarCriacaoBookOrdens.js';

Given(/^que recebo o Market Data em formato Json$/, () => {
    ValidarCriacaoBookOrdens.validarSeExisteMarketData();
});

Given(/^este Market Data possua os campos sessao, timestamp, lado, preco, quantidade, conta, symbol$/, () => {
	cy.fixture('marketdata.json').then(json => {
  		ValidarCriacaoBookOrdens.validarCamposObrigatorios(json);
	});
});

When(/^crio o book de Ordens$/, () => {
	cy.criarBookOrdens();
});

Then(/^o book de Ordens deve ser criado com sucesso$/, () => {
	ValidarCriacaoBookOrdens.ValidarCriacaoBookOrdens();
});











