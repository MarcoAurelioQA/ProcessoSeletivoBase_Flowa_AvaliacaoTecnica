import ValidarCincoPioresOfertasVenda from '../pages/actions/ValidarCincoPioresOfertasVenda/ValidarCincoPioresOfertasVenda.js';

When(/^identifico as cinco Piores Ordens de Venda$/, () => {
	ValidarCincoPioresOfertasVenda.identificarCincoPioresOfertasVenda();
});

Then(/^devo validar que apenas as cinco Piores ofertas de Venda estejam sendo apresentadas$/, () => {
	ValidarCincoPioresOfertasVenda.visualizarCincoPioresOfertasVenda();
	ValidarCincoPioresOfertasVenda.ValidarCincoPioresOfertasVenda();
});

