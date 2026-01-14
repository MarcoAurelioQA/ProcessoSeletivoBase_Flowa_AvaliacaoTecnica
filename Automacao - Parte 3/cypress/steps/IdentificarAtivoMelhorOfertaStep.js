import IdentificarAtivoMelhorOferta from '../pages/actions/IdentificarAtivoMelhorOferta/IdentificarAtivoMelhorOferta.js';


When(/^eu analiso as ofertas de compra no book$/, () => {
	IdentificarAtivoMelhorOferta.analisarOfertasCompraNoBook();
});

Then(/^devo identificar o ativo com o maior preço de compra$/, () => {
	IdentificarAtivoMelhorOferta.identificarAtivoMaiorPrecoCompra();
});

Then(/^devo apresentar a melhor oferta de compra$/, () => {
	IdentificarAtivoMelhorOferta.apresentarMelhorOfertaCompra();
});



When(/^eu analiso as ofertas de venda no book$/, () => {
	IdentificarAtivoMelhorOferta.analisarOfertasVendaNoBook();
});

Then(/^devo identificar o ativo com o menor preço de venda$/, () => {
	IdentificarAtivoMelhorOferta.identificarAtivoMenorPrecoVenda();
});

Then(/^devo apresentar a melhor oferta de venda$/, () => {
	IdentificarAtivoMelhorOferta.apresentarMelhorOfertaVenda();
});
