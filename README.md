<div align="center">

# Pet Shop Dev

### Uma experiência digital para apresentar serviços e cuidados para pets.

Landing page responsiva desenvolvida com Next.js, React, TypeScript e Tailwind CSS, com componentes reutilizáveis, animações e carrosséis interativos.

<p>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

**[Acessar o projeto](https://project-next-blue.vercel.app/)**

<img width="1905" height="905" alt="image" src="https://github.com/user-attachments/assets/514b3255-9b5b-44e3-ab64-46128acb422b" />


</div>

<!-- TODO(CAPA): capturar a página inicial da aplicação publicada em resolução desktop.
Salvar a captura em docs/images/readme/home-desktop.webp.
Quando o arquivo existir, ativar a linha abaixo:

<img width="100%" alt="Página inicial do Pet Shop Dev na versão desktop" src="./docs/images/readme/home-desktop.webp" />
-->

## Sobre o projeto

O **Pet Shop Dev** é uma landing page de estudo que apresenta um pet shop fictício, seus serviços, informações institucionais, depoimentos ilustrativos e canais de contato.

Desenvolvi o projeto acompanhando um tutorial no YouTube para explorar o Next.js e aprofundar meus conhecimentos em desenvolvimento frontend, desde a estruturação dos componentes e a adaptação do layout até a publicação na Vercel.

O foco foi construir uma página visualmente agradável, responsiva e organizada em componentes.

> Projeto demonstrativo. Os serviços, depoimentos e informações comerciais são ilustrativos; os contatos e links ainda precisam de configuração para uso comercial real.

<!-- TODO(CRÉDITO): acrescentar o link do tutorial original quando estiver disponível. -->

## Produto em ação

### Apresentação e serviços

A interface apresenta os serviços de banho e tosa, consulta veterinária, táxi pet e hotel para pets em um carrossel interativo, com informações e links para contato.

<!-- TODO(GALERIA): salvar as duas capturas reais antes de ativar a tabela.
<table>
  <tr>
    <td width="50%" align="center">
      <img width="100%" alt="Seção institucional do Pet Shop Dev" src="./docs/images/readme/sobre.webp" />
      <br /><strong>Apresentação do pet shop</strong>
    </td>
    <td width="50%" align="center">
      <img width="100%" alt="Carrossel de serviços disponíveis" src="./docs/images/readme/servicos.webp" />
      <br /><strong>Serviços e opções de atendimento</strong>
    </td>
  </tr>
</table>
-->

### Experiência mobile

A página adapta a disposição das imagens, textos e cartões de serviços para diferentes tamanhos de tela.

<!-- TODO(MOBILE): utilizar capturas reais feitas com a mesma largura de viewport mobile.
Salvar em docs/images/readme/mobile/ e ativar o bloco somente quando as imagens existirem.
<p align="center">
  <img width="30%" alt="Página inicial do Pet Shop Dev no celular" src="./docs/images/readme/mobile/home.webp" />
  &nbsp;
  <img width="30%" alt="Carrossel de serviços no celular" src="./docs/images/readme/mobile/servicos.webp" />
  &nbsp;
  <img width="30%" alt="Seção de depoimentos no celular" src="./docs/images/readme/mobile/depoimentos.webp" />
</p>
--> 
<img width="330" height="819" alt="image" src="https://github.com/user-attachments/assets/da842438-f53f-40ee-853f-5f11ff7da8a4" />
<img width="330" height="821" alt="image" src="https://github.com/user-attachments/assets/a9ea666f-9f09-450b-8500-f7aa46b35106" />
<img width="330" height="824" alt="image" src="https://github.com/user-attachments/assets/97bb8f43-c895-402d-8892-f42d4c7214bd" />






## Funcionalidades

| Seção | Recursos |
| --- | --- |
| **Hero** | Apresentação inicial, imagens de destaque e chamada para contato. |
| **Sobre** | Informações institucionais, diferenciais e imagens. |
| **Serviços** | Cartões de serviços, duração e navegação em carrossel. |
| **Depoimentos** | Carrossel interativo com avaliações ilustrativas. |
| **Marcas e rodapé** | Exibição de marcas, informações de contato e ícones de redes sociais. |
| **Responsividade** | Layout adaptado a telas de diferentes tamanhos. |
| **Animações** | Transições de entrada com a biblioteca AOS. |

## Stack tecnológica

| Tecnologia | Aplicação no projeto |
| --- | --- |
| **Next.js 16** | Framework React, App Router e componente de imagens. |
| **React 19** | Componentização e interações da interface. |
| **TypeScript** | Tipagem do código. |
| **Tailwind CSS 4** | Estilização, layout e breakpoints responsivos. |
| **Embla Carousel** | Navegação dos carrosséis de serviços e depoimentos. |
| **AOS** | Animações durante a navegação pela página. |
| **Lucide e Phosphor Icons** | Ícones de serviços, navegação e redes sociais. |
| **Vercel** | Hospedagem da demonstração web. |

## Estrutura do projeto

```text
ProjectNext/
├── public/                    # Imagens e recursos estáticos
├── src/
│   └── app/
│       ├── _components/
│       │   ├── hero.tsx        # Apresentação inicial
│       │   ├── about.tsx       # Informações institucionais
│       │   ├── services.tsx    # Carrossel de serviços
│       │   ├── testimonials.tsx # Carrossel de depoimentos
│       │   ├── footer.tsx      # Marcas e rodapé
│       │   └── aos-init.tsx    # Inicialização das animações
│       ├── page.tsx            # Composição da landing page
│       ├── layout.tsx          # Layout global e fontes
│       └── globals.css         # Estilos globais
└── package.json                # Dependências e scripts
```

As seções visuais são compostas em uma única página pelo App Router. Os componentes que utilizam interações de carrossel e animações executam no cliente.
<img width="1904" height="908" alt="image" src="https://github.com/user-attachments/assets/2c5517d7-acb6-4573-b1b0-0f737e154f27" />


## Como executar

Pré-requisitos: Git, npm e uma versão do Node.js compatível com Next.js 16.

```bash
git clone https://github.com/Izaac-eduardo/ProjectNext.git
cd ProjectNext
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

Para gerar e executar a versão de produção:

```bash
npm run build
npm start
```

## Aprendizados

- Organização de uma aplicação com Next.js App Router.
- Composição de interfaces utilizando componentes React e TypeScript.
- Estilização responsiva com Tailwind CSS.
- Implementação de carrosséis e animações.
- Uso do componente `Image` do Next.js para servir imagens.
- Publicação de um projeto frontend na Vercel.

## Possibilidades de evolução

- Configurar os links e contatos de demonstração para um cenário real.
- Revisar textos, metadados e acessibilidade.
- Adicionar testes automatizados para interações e responsividade.

## Autor

**[Izaac Eduardo Soares](https://github.com/Izaac-eduardo)** — Estudante de Análise e Desenvolvimento de Sistemas.

Projeto pessoal de aprendizado desenvolvido a partir de um tutorial no YouTube, com foco em Next.js e desenvolvimento frontend.
