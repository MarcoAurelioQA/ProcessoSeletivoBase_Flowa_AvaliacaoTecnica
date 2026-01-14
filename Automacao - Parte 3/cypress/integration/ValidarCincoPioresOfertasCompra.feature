Feature: Validar Cinco Melhores Ofertas do Lado de Compra
    
   
   Scenario Outline: "<fluxo>"

        Given que recebo o Market Data em formato Json
        And   este Market Data possua os campos sessao, timestamp, lado, preco, quantidade, conta, symbol
        And   crio o book de Ordens
        When  identifico as cinco Piores Ordens de Compra
        Then  devo validar que apenas as cinco Piores ofertas de Compra estejam sendo apresentadas
    
        @FB 
        Examples:
            | fluxo                                         |
            | FB001_Validar_Cinco_Piores_Ofertas_Compra     | 