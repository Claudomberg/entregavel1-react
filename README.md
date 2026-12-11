# Minha primeira aplicação React

Projeto desenvolvido para a disciplina de React, com o objetivo de aprender os conceitos iniciais de JSX, componentes funcionais e props.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- CSS

## Componentes

- **Header:** cabeçalho da página.
- **Footer:** rodapé da página.
- **Card:** apresenta informações recebidas por props.
- **Lista:** recebe um array e exibe seus elementos utilizando o método map().
- **App:** reúne todos os componentes.

## Reflexão

### Qual a diferença entre a abordagem imperativa e a declarativa?

Na abordagem imperativa, precisamos informar passo a passo como o JavaScript deve modificar os elementos do DOM. Na abordagem declarativa do React, informamos como queremos que a interface seja apresentada, e o React realiza as atualizações necessárias.

### Por que o Virtual DOM otimiza a performance?

O Virtual DOM permite que o React compare a representação anterior da interface com a nova, identificando o que mudou. Assim, evita alterações desnecessárias no DOM real, tornando as atualizações mais eficientes em muitos casos.

## Como executar

Instale as dependências com `npm install` e execute o projeto com `npm run dev`.

## Autor

Claudomberg Oliveira