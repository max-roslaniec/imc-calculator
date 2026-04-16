<div align="center">

<img src="./preview.png" alt="IMC Calculator Preview" width="600" />

# ⚖️ Calculadora de IMC

### Projeto desenvolvido durante o curso de **ReactJS** na [EBAC](https://ebaconline.com.br/)

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

</div>

---

## 📋 Sobre o Projeto

A **Calculadora de IMC** é uma aplicação web que permite ao usuário calcular seu **Índice de Massa Corporal (IMC)** de forma rápida e intuitiva. O usuário insere sua altura e peso, e o app retorna o valor calculado junto com a classificação de acordo com a tabela oficial da OMS.

> **IMC = Peso (kg) ÷ Altura² (m)**

---

## ✨ Funcionalidades

- 📏 Entrada de **altura** (em metros)
- 🏋️ Entrada de **peso** (em quilogramas)
- 🧮 **Cálculo automático** do IMC
- 🏷️ **Classificação** com badge colorido
- 📊 **Tabela completa** das categorias de IMC com destaque da linha ativa
- ✅ **Validação** de dados de entrada
- 🎨 Design **dark glassmorphism** premium e responsivo
- 💫 **Animações** de resultado com efeito pop-in

---

## 📊 Tabela de Classificação (OMS)

| IMC | Classificação |
|-----|--------------|
| `< 18.5` | 🧊 Abaixo do Peso |
| `18.5 – 24.9` | ✅ Peso Normal |
| `25.0 – 29.9` | ⚠️ Sobrepeso |
| `30.0 – 34.9` | 🔶 Obesidade Grau I |
| `35.0 – 39.9` | 🔴 Obesidade Grau II |
| `≥ 40.0` | 🆘 Obesidade Grau III |

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v16+
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/imc-calculator.git

# 2. Entre na pasta do projeto
cd imc-calculator

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm start
```

A aplicação será aberta automaticamente em [http://localhost:3000](http://localhost:3000).

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|-----------|-----|
| **React 18** | Framework principal |
| **React Hooks** (`useState`) | Gerenciamento de estado |
| **CSS3** | Estilização (glassmorphism, animações) |
| **Google Fonts** (Inter) | Tipografia |
| **JavaScript ES6+** | Lógica de cálculo e validação |

---

## 📁 Estrutura do Projeto

```
imc-calculator/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Componente principal (formulário + cálculo + tabela)
│   ├── App.css         # Estilos premium (glassmorphism, animações)
│   └── index.js        # Entry point React
├── preview.png         # Preview da aplicação
└── README.md
```

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto foram praticados:

- ✔️ Criação e configuração de projeto React com `create-react-app`
- ✔️ Uso de **Hooks** (`useState`) para controle de estado
- ✔️ **Manipulação de formulários** de forma controlada em React
- ✔️ **Validação** de dados no front-end
- ✔️ Lógica de cálculo com **funções JavaScript puras**
- ✔️ Renderização condicional de componentes
- ✔️ **Tabelas dinâmicas** com destaque de linha baseado em estado
- ✔️ Design responsivo com CSS avançado

---

## 👨‍💻 Autor

Desenvolvido com ❤️ como exercício do **Módulo de ReactJS** da EBAC.

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
