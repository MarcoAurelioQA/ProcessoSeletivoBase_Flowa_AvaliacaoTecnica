const ele = require ('./elements.js').ELEMENTS;
const pageLink = require ('../../../data/links.data.json');
const empresaMaisNegociadaRequest  = require ('../../../requests/EmpresasMaisNegociadas.request.js');
const EmpresasComMaioresAltas  = require ('../../../requests/EmpresasComMaioresAltas.request.js');
const EmpresasComMaioresBaixas  = require ('../../../requests/EmpresasComMaioresBaixas.request.js');

    class ConsultarEmpresaMaisNegociada {

        acessarB3(linkB3) {
            var dados = pageLink.filter(a=>a.scenario == linkB3);
            var dado = dados[0];
            cy.visit(dado.data.link)

            cy.get(ele.buttonFecharPopUpInicial, { timeout: 20000 }).should('be.visible').click();
            cy.get(ele.buttonAceitarCookies, { timeout: 20000 }).should('be.visible').click();

         }

        acessarTelaAcompanharCotacoes(){

           cy.contains(ele.buttonAcompanharCotacoes, { timeout: 20000 }).should('be.visible').click();
           cy.contains(ele.titleAcompanharAcoes, { timeout: 20000 }).should('be.visible');

        };
        
        visualizarListaEmpresasMaisNegociadas(){

            cy.get(ele.tableEmpresasMaisNegociadas).scrollIntoView();

        };

        buscarEmpresaMaisNegociada() {
            
              return empresaMaisNegociadaRequest.getEmpresasMaisNegociadas()
                .then((empresas) => {
                    const empresa = empresas[0];
                    cy.log(`Empresa mais negociada: ${empresa.ticker}`);

                    cy.wrap(empresa).as('empresaMaisNegociada'); 
                });
        };

        
        validarEmpresaMaisNegociadaEstaMaioresAltas(){

            cy.get("@empresaMaisNegociada").then((empresa) => {

                return EmpresasComMaioresAltas.getEmpresasComMaioresAltas()
                    .then((empresasMioresAltas) => {
                        const listaEmpresasMaioresAltas = empresasMioresAltas.map(empresa => empresa.ticker);

                        expect(listaEmpresasMaioresAltas).to.include(empresa.ticker);

                        cy.log(`A ${empresa.ticker} se encontra nas Maiores Altas`);
                });

            });
        };

        validarEmpresaMaisNegociadaNaoEstaMaioresBaixas(){

            cy.get("@empresaMaisNegociada").then((empresa) => {

                return EmpresasComMaioresBaixas.getEmpresasComMaioresBaixas()
                    .then((empresasMioresBaixas) => {
                        const listaEmpresasMaioresBaixas = empresasMioresBaixas.map(empresa => empresa.ticker);

                        expect(listaEmpresasMaioresBaixas).to.not.include(empresa.ticker);

                        cy.log(`A ${empresa.ticker} nao se encontra nas Maiores Baixas`);
                });

            });
        };


    // Cinco empresas mais negociadas

        capturarCintoEmpresasMaisNegociadas(){

              return empresaMaisNegociadaRequest.getEmpresasMaisNegociadas()
                .then((empresas) => {

                    const CincoEmpresasMaisNegociadas = empresas.slice(0, 5);;

                    cy.wrap(CincoEmpresasMaisNegociadas).as('CincoEmpresasMaisNegociadas'); 
                });

        };

    // Cinco empresas Maiores Altas

        capturarCintoEmpresasMaioresAltas(){

              return EmpresasComMaioresAltas.getEmpresasComMaioresAltas()
              .then((empresasMioresAltas) => {
                
                    const CincoEmpresasMioresAltas = empresasMioresAltas.slice(0, 5);;

                    cy.wrap(CincoEmpresasMioresAltas).as('CincoEmpresasMioresAltas'); 
                });

        };

    // Cinco empresas Maiores Baixas
    
        capturarCintoEmpresasMaioresBaixas(){

              return EmpresasComMaioresBaixas.getEmpresasComMaioresBaixas()
              .then((empresasMioresBaixas) => {
                
                    const CincoEmpresasMioresBaixas = empresasMioresBaixas.slice(0, 5);;

                    cy.wrap(CincoEmpresasMioresBaixas).as('CincoEmpresasMioresBaixas'); 
                });

        };

    // Apresentar Empresas Pesquisadas
        
        apresentarEmpresasPesquisadas(){
            cy.get('@CincoEmpresasMaisNegociadas').then((empresas) => {

                cy.log('5 Empresas Mais Negociadas');

                empresas.forEach((empresa, index) => {
                    cy.log(`${index + 1} Empresa - ${empresa.ticker}`);
                });
            });

             cy.get('@CincoEmpresasMioresAltas').then((empresas) => {

                cy.log('5 Empresas Maiores Altas');

                empresas.forEach((empresa, index) => {
                    cy.log(`${index + 1} Empresa - ${empresa.ticker}`);
                });
            });

             cy.get('@CincoEmpresasMioresBaixas').then((empresas) => {

                cy.log('5 Empresas Maiores Baixas');

                empresas.forEach((empresa, index) => {
                    cy.log(`${index + 1} Empresa - ${empresa.ticker}`);
                });
            });
        };
        
    }
    export default new ConsultarEmpresaMaisNegociada(); 





