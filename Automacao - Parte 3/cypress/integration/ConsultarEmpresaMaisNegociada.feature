Feature: Consultar empresa mais negociada
    
   
   Scenario Outline: "<fluxo>"

        Given que acesso site da B3 "<link_B3>"
        And   acesso a tela de Acompanhar as Cotacoes 
        When  visualizo a lista de empresas mais negociadas 
        Then  devo visualizar a empresa mais negociada
        And   a empresa mais negociada deve ser visualizada na lista de maiores altas
        And   a empresa mais negociada nao deve constar na lista de maiores baixas

        @FB 
        Examples:
            | fluxo                                  | link_B3  | 
            | FB001_Validar_Empresa_Mais_Negociada   | link_B3  |
      

      Scenario Outline: <fluxo> 

        Given que acesso site da B3 "<link_B3>"
        And   acesso a tela de Acompanhar as Cotacoes 
        When  visualizo a lista de empresas mais negociadas 
        Then  devo capturar as 5 empresas mais negociadas
        And   devo capturar as 5 empresas com maiores altas
        And   devo capturar as 5 empresas com maiores baixas
        And   devo apresentar empresas pesquisadas
        
        @FA
        Examples:
            | fluxo                                      | link_B3 |
            | FA001_Apresentar_Empresas_Pesquisadas      | link_B3 |
