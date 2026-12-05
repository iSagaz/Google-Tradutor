# 🌐 Google Tradutor Sagaz

Aplicação web de tradução de textos desenvolvida com **React e Tailwind CSS**, utilizando a API MyMemory para realizar traduções entre diferentes idiomas em tempo real.

O projeto foi desenvolvido com o objetivo de praticar desenvolvimento de interfaces dinâmicas, gerenciamento de estados, consumo de APIs externas e programação assíncrona com JavaScript.

## 🚀 Funcionalidades

- Tradução automática conforme o usuário digita.
- Suporte a 7 idiomas: português, inglês, espanhol, francês, alemão, italiano e russo.
- Seleção de idioma de origem e destino.
- Botão para inverter os idiomas e o conteúdo da tradução.
- Indicador visual de carregamento durante as requisições.
- Tratamento de erros durante o processo de tradução.
- Cancelamento de requisições anteriores para evitar respostas desnecessárias.
- Interface responsiva e intuitiva.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| React | Construção da interface e gerenciamento de componentes |
| JavaScript | Lógica e funcionalidades da aplicação |
| Tailwind CSS | Estilização e responsividade |
| Vite | Ambiente de desenvolvimento |
| MyMemory API | Serviço externo de tradução |

## 🧠 Conceitos aplicados

Durante o desenvolvimento, foram utilizados conceitos importantes do desenvolvimento Web:

- **useState:** gerenciamento dos idiomas selecionados, textos, carregamento e erros.
- **useEffect:** monitoramento das alterações nos campos de tradução.
- **Fetch API:** comunicação com serviços externos.
- **Async/Await:** gerenciamento de operações assíncronas.
- **AbortController:** cancelamento de requisições anteriores.
- **Debounce:** atraso de 700 ms antes de solicitar uma nova tradução, evitando requisições a cada tecla digitada.
- **Tratamento de erros:** identificação de falhas nas respostas da API.

## ⚙️ Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- Git instalado.

### Instalação

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Entre na pasta do projeto:

```bash
cd nome-do-projeto
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço disponibilizado pelo Vite no terminal.

## 🔌 API utilizada

O projeto utiliza a [MyMemory Translation API](https://mymemory.translated.net/doc/spec.php) para processar as traduções.

As solicitações são realizadas por meio de requisições HTTP, enviando o texto original e o par de idiomas selecionados.

**Observação:** o funcionamento das traduções depende da disponibilidade e das limitações do serviço externo. Cada consulta possui um limite máximo de 500 caracteres.

## 🎯 Objetivo do projeto

Este projeto faz parte da minha jornada de aprendizado em desenvolvimento Web, com foco na aplicação prática de React, consumo de APIs e construção de aplicações interativas.

Mais do que construir uma interface, o objetivo foi compreender como diferentes tecnologias trabalham em conjunto para entregar uma aplicação funcional.

---

**Desenvolvido por Enzo Sagaz** | Desenvolvedor Web em formação.

