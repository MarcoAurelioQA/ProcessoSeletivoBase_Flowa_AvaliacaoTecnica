@FB
Feature: Identificar qual ativo possui a pior oferta


    Background:
        Given que recebo o Market Data em formato Json
        And   este Market Data possua os campos sessao, timestamp, lado, preco, quantidade, conta, symbol
        And   crio o book de Ordens

    Scenario Outline: "<fluxo>"

        When eu analiso as ofertas de compra no book             
        Then devo identificar o ativo com o menor preço de compra 
        And  devo apresentar a pior oferta de compra

         
        Examples:
            | fluxo                                          |
            | FB001_Identificar_Ativo_Pior_Oferta_Compra     | 


    Scenario Outline: "<fluxo>" 

        When eu analiso as ofertas de venda no book             
        Then devo identificar o ativo com o maior preço de venda 
        And  devo apresentar a pior oferta de venda

         
        Examples:
            | fluxo                                        |
            | FB001_Identificar_Ativo_Pior_Oferta_Venda    |  