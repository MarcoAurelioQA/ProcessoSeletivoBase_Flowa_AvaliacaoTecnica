import ValidarCincoMelhoresOfertasVenda from '../pages/actions/ValidarCincoMelhoresOfertasVenda/ValidarCincoMelhoresOfertasVenda.js';


When(/^identifico as cinco melhores ofertas de Venda$/, () => {
	ValidarCincoMelhoresOfertasVenda.identificarCincoMelhoresOfertasVenda();
	
});

Then(/^devo validar que apenas as cinco melhores ofertas de Venda$/, () => {
	ValidarCincoMelhoresOfertasVenda.visualizarCincoMelhoresOfertasVenda();
	ValidarCincoMelhoresOfertasVenda.validarCincoMelhoresOfertasVenda();
});

