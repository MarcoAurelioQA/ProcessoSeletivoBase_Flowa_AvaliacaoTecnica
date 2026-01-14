# Desafio QA - Parte 3 

## Infomações

 - Este projeto contém automações desenvolvidas em **Cypress** utilizando **BDD (Behavior Driven Development)** com cenários escritos em português.
 - Foi utilizado o Allure Report para melhor visuzalização dos resultados dos testes
 - Dentro do projeto tem um README.md onde vão encontrar informaçãoes para executar os testes automatizados.
 - Dentro do projeto contem os cenários solicitados e o criterio de aceite do Desafio 1 
 - Todos as features de automação se encontra dentro da pasta **cypress\integration**

### **Desafio 1 - BDD e Análise Funcional**
- Cenários BDD para validação de ofertas de ativos
- Critérios de aceitação para funcionalidades 

### **Desafio 2 - Market Data (Análise de Dados)**
- As 7 etapas desse desafio foram automatizadas.


# 🚀 Projeto de Automação BDD com Cypress e Allure

## 📝 Descrição do Projeto

Este projeto é uma **solução de automação de testes end-to-end** para aplicações web, utilizando **Cypress**, **BDD (Behavior Driven Development)** com **Cucumber/Gherkin** e **relatórios Allure**.  
A automação foi focada no site do mercado financeiro **B3**.

---

## 🌟 Principais características do projeto
- **BDD (Behavior Driven Development)**  
  Testes escritos em **Gherkin** (Given, When, Then), promovendo legibilidade e colaboração entre equipes de negócio e QA.

- **Cypress**  
  Framework moderno de automação web, com execução rápida e confiável. Suporta testes em **modo headless** (sem interface) ou GUI (com interface gráfica).

- **Page Actions / Page Object**  
  Organização do código baseada em **classes de ações por página**, separando a lógica de interação da lógica de teste, garantindo **manutenibilidade e reutilização**.

- **Allure Report**  
  Relatórios visuais e detalhados, incluindo:  
  - ✅ Passos dos testes executados  
  - 📸 Screenshots  
  - 🎥 Vídeos em caso de falha  
  - 📊 Resultados de testes BDD claros e organizados

- **Execução simplificada**  
  O usuário precisa apenas rodar **`npm install`** para instalar todas as dependências.  
  Comandos simples permitem: abrir Cypress, executar testes headless.

---

## 🎯 Benefícios do projeto
- ⏱ Redução de esforço manual em testes repetitivos  
- ✅ Maior confiabilidade na validação do comportamento da aplicação  
- 💬 Comunicação clara entre áreas técnicas e de negócio  
- 🛠 Facilidade de manutenção e expansão de testes  

---

## ⚙️ Pré-requisitos
Antes de começar, certifique-se de ter instalado:  
- **Node.js** (>= 18)  
- **npm**  
- **Java** (para Allure, versão >= 8)

---

## 📦 Instalação
Na raiz do projeto, execute:

```bash
npm install
```

```bash
npm update
```

Isso vai instalar: Cypress, Cucumber preprocessor.

Também na raiz do projeto, execute:

```bash
npm update allure-commandline
```

Isso vai instalar: o Allure Commandline.

---


### Comandos principais

#### Abrir Cypress GUI (Interface gráfica)

```bash
npm run cy:open
```

#### Executar Cypress headless com allure

```bash
npm run cypress:clean-run
```

#### Gerar Relatório allure

```bash
npm run allure:generate 
```

#### Abrir relatório Allure

```bash
npm run allure:open
```