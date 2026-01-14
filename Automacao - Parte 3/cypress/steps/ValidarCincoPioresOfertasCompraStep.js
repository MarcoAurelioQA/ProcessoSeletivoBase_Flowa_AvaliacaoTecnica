import ValidarCincoPioresOfertasCompra from '../pages/actions/ValidarCincoPioresOfertasCompra/ValidarCincoPioresOfertasCompra.js';

When(/^identifico as cinco Piores Ordens de Compra$/, () => {
	ValidarCincoPioresOfertasCompra.identificarCincoPioresOfertasCompra();
});

Then(/^devo validar que apenas as cinco Piores ofertas de Compra estejam sendo apresentadas$/, () => {
	ValidarCincoPioresOfertasCompra.visualizarCincoPioresOfertasCompra();
	ValidarCincoPioresOfertasCompra.ValidarCincoPioresOfertasCompra();
});



