Feature: Validar Criacao de Book de Ordens
    
   
   Scenario Outline: "<fluxo>"

        Given que recebo o Market Data em formato Json
        And   este Market Data possua os campos sessao, timestamp, lado, preco, quantidade, conta, symbol
        And   crio o book de Ordens
        Then  o book de Ordens deve ser criado com sucesso
    
        @FB 
        Examples:
            | fluxo                          |
            | FB001_Validar_Criacao_Ordens   | 