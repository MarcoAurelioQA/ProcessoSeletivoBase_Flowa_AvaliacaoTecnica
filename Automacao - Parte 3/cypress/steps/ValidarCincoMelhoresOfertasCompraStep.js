import ValidarCincoMelhoresOfertasCompra from '../pages/actions/ValidarCincoMelhoresOfertasCompra/ValidarCincoMelhoresOfertasCompra.js';

When(/^identifico as cinco melhores ofertas de compra$/, () => {
	ValidarCincoMelhoresOfertasCompra.identificarCincoMelhoresOfertasCompra();
});

Then(/^devo validar que apenas as cinco melhores ofertas de compra$/, () => {
	ValidarCincoMelhoresOfertasCompra.visualizarCincoMelhoresOfertasCompra();
	ValidarCincoMelhoresOfertasCompra.validarCincoMelhoresOfertasCompra();
});
