Feature: Validar Cinco Melhores Ofertas do Lado de Venda
    
   
   Scenario Outline: "<fluxo>"

        Given que recebo o Market Data em formato Json
        And   este Market Data possua os campos sessao, timestamp, lado, preco, quantidade, conta, symbol
        And   crio o book de Ordens
        When  identifico as cinco melhores ofertas de Venda
        Then  devo validar que apenas as cinco melhores ofertas de Venda 
    
        @FB 
        Examples:
            | fluxo                                         |
            | FB001_Validar_Cinco_Melhores_Ofertas_Venda    | 