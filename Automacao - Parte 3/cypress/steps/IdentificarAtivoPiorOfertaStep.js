import IdentificarAtivoPiorOferta from '../pages/actions/IdentificarAtivoPiorOferta/IdentificarAtivoPiorOferta.js';


When(/^eu analiso as ofertas de compra no book$/, () => {
	IdentificarAtivoPiorOferta.analisarOfertasCompraNoBook();
});

Then(/^devo identificar o ativo com o menor preço de compra$/, () => {
	IdentificarAtivoPiorOferta.identificarAtivoMenorPrecoCompra();
});

Then(/^devo apresentar a pior oferta de compra$/, () => {
	IdentificarAtivoPiorOferta.apresentarPiorOfertaCompra();
});


When(/^eu analiso as ofertas de venda no book$/, () => {
	IdentificarAtivoPiorOferta.analisarOfertasVendaNoBook();
});

Then(/^devo identificar o ativo com o maior preço de venda$/, () => {
	IdentificarAtivoPiorOferta.identificarAtivoMaiorPrecoVenda();
});

Then(/^devo apresentar a pior oferta de venda$/, () => {
	IdentificarAtivoPiorOferta.apresentarPiorOfertaVenda();
});
