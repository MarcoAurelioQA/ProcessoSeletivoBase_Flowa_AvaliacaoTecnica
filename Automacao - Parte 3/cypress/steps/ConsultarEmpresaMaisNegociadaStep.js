import ConsultarEmpresaMaisNegociada from '../pages/actions/ConsultarEmpresaMaisNegociada/ConsultarEmpresaMaisNegociada.js';

Given(/^que acesso site da B3 "([^"]*)"$/, (linkB3) => {
	ConsultarEmpresaMaisNegociada.acessarB3(linkB3);
});

Given(/^acesso a tela de Acompanhar as Cotacoes$/, () => {
	ConsultarEmpresaMaisNegociada.acessarTelaAcompanharCotacoes();
});

When(/^visualizo a lista de empresas mais negociadas$/, () => {
	ConsultarEmpresaMaisNegociada.visualizarListaEmpresasMaisNegociadas();
});

Then(/^devo visualizar a empresa mais negociada$/, () => {
	ConsultarEmpresaMaisNegociada.buscarEmpresaMaisNegociada();
});

Then(/^a empresa mais negociada deve ser visualizada na lista de maiores altas$/, () => {
	ConsultarEmpresaMaisNegociada.validarEmpresaMaisNegociadaEstaMaioresAltas();
});

Then(/^a empresa mais negociada nao deve constar na lista de maiores baixas$/, () => {
	ConsultarEmpresaMaisNegociada.validarEmpresaMaisNegociadaNaoEstaMaioresBaixas();
});


Then(/^devo capturar as 5 empresas mais negociadas$/, () => {
	ConsultarEmpresaMaisNegociada.capturarCintoEmpresasMaisNegociadas();
});


Then(/^devo capturar as 5 empresas com maiores altas$/, () => {
	ConsultarEmpresaMaisNegociada.capturarCintoEmpresasMaioresAltas();
});


Then(/^devo capturar as 5 empresas com maiores baixas$/, () => {
	ConsultarEmpresaMaisNegociada.capturarCintoEmpresasMaioresBaixas();
});

Then(/^devo apresentar empresas pesquisadas$/, () => {
	ConsultarEmpresaMaisNegociada.apresentarEmpresasPesquisadas();
});











