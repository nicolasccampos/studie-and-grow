# Engenharia de Requisitos, UX & Gestão Ágil


Esta documentação reúne conceitos estudados durante a graduação em Ciência da Computação e os relaciona a situações práticas de desenvolvimento de sistemas. O foco está em compreender o problema, identificar as necessidades dos usuários, definir requisitos, estruturar informações e organizar o trabalho da equipe.


## Sobre este conteúdo


Esta documentação reúne conceitos estudados durante a graduação em Ciência da Computação, relacionando fundamentos teóricos a situações práticas de desenvolvimento de sistemas. 


Com o objetivo de compreender o problema, identificar as necessidades dos usuários, definir os requisitos, estruturar as informações e organizar o trabalho da equipe.


---


## 1. Engenharia de Requisitos


### O que é levantamento de requisitos?


É o processo de identificar, compreender e documentar as necessidades, expectativas e funcionalidades que um sistema deverá oferecer.


Funciona como uma planta baixa do software, pois orienta o planejamento e o desenvolvimento da aplicação.


### Requisitos funcionais (RF)


Descrevem as funcionalidades e ações que o sistema deve executar.


Exemplos:

- Permitir o cadastro de usuários.
- Realizar autenticação.
- Cadastrar e editar eventos.
- Permitir o envio de propostas.

### Requisitos não funcionais (RNF)


Descrevem características e condições de qualidade do sistema.


Exemplos:

- Responsividade em dispositivos móveis.
- Bom desempenho.
- Segurança das informações.
- Facilidade de utilização.

### Técnicas de coleta de requisitos

- Entrevistas: conversas com usuários e stakeholders para compreender suas necessidades.
- Questionários: coleta estruturada de informações de diferentes usuários.
- Prototipação: apresentação de uma representação do sistema para avaliar ideias e fluxos.

### Priorização com MoSCoW


Método utilizado para organizar requisitos de acordo com sua prioridade.


| Prioridade  | Significado                                      |
| ----------- | ------------------------------------------------ |
| Must have   | Requisito essencial para esta versão do projeto  |
| Should have | Requisito importante, mas não essencial          |
| Could have  | Melhoria desejável, se houver tempo e recursos   |
| Won't have  | Requisito que não será desenvolvido nesta versão |


A priorização ajuda a equipe a concentrar esforços nas funcionalidades mais importantes e evitar o crescimento descontrolado do escopo.


### Documentação e validação


A documentação mantém os requisitos registrados e acessíveis à equipe.


A validação verifica se os requisitos representam corretamente as necessidades dos usuários.


O gerenciamento contínuo acompanha alterações, prioridades e decisões durante o desenvolvimento.


Ferramentas de apoio: Figma, Trello, Asana, Notion e Office 365.


---


## 2. UX/UI e Prototipagem


### UX — User Experience


Experiência do usuário. Está relacionada à experiência que uma pessoa possui ao utilizar um produto ou serviço.


O objetivo é desenvolver soluções úteis, intuitivas e adequadas às necessidades do público.


### UI — User Interface


Interface do usuário. Está relacionada aos elementos visuais e interativos da aplicação, como botões, menus, campos, cores e tipografia.


### Prototipagem


Processo de criação de uma representação do sistema antes de sua implementação.


Permite visualizar, testar e aperfeiçoar a estrutura e a interação entre as telas.


### Fluxo de criação de um protótipo

1. Definição dos objetivos e público-alvo.
2. Criação do wireframe de baixa fidelidade.
3. Organização dos conteúdos.
4. Desenvolvimento do mockup de alta fidelidade.
5. Realização dos testes de usabilidade.
6. Ajustes e melhorias com base no feedback.

### Wireframe x Mockup


**Wireframe:** representa a estrutura, hierarquia e navegação da interface, sem priorizar sua aparência visual.


**Mockup:** representa a aparência visual mais próxima do produto final, incluindo cores, tipografia e identidade visual.


### Testes de usabilidade


Avaliam a facilidade de utilização de um sistema por meio da interação com usuários reais.


Permitem identificar dificuldades, falhas de navegação e problemas de compreensão.


O feedback deve ser utilizado para corrigir problemas e aprimorar o protótipo em ciclos iterativos.


Fluxo: testar → identificar problemas → coletar feedback → corrigir → testar novamente.


---


## 3. Arquitetura da Informação


### O que é?


Área que reúne conceitos de design, computação e psicologia cognitiva para organizar informações e facilitar a compreensão e navegação dos usuários.


### Quatro princípios fundamentais


| Princípio   | Aplicação                                        |
| ----------- | ------------------------------------------------ |
| Organização | Agrupar informações de maneira lógica            |
| Navegação   | Facilitar os caminhos dentro do sistema          |
| Rotulagem   | Utilizar nomes claros para identificar elementos |
| Busca       | Facilitar a localização de informações           |


### Cinco etapas da Arquitetura da Informação

1. **Pesquisa:** conhecer usuários, necessidades e comportamentos.
2. **Análise:** identificar padrões e tendências nas informações coletadas.
3. **Desenho:** definir a organização, rotulagem e navegação.
4. **Implementação:** aplicar a estrutura planejada no sistema.
5. **Avaliação:** realizar testes, analisar resultados e identificar melhorias.

Uma arquitetura bem planejada reduz erros, retrabalho e custos de manutenção, além de melhorar a experiência dos usuários.


---


## 4. Heurísticas de Nielsen


As heurísticas de Nielsen são dez princípios utilizados para avaliar e melhorar a usabilidade de interfaces.


| Princípio                            | Aplicação prática                                          |
| ------------------------------------ | ---------------------------------------------------------- |
| Visibilidade do estado do sistema    | Apresentar uma mensagem após salvar um formulário          |
| Correspondência com o mundo real     | Utilizar termos familiares ao usuário                      |
| Controle e liberdade                 | Permitir cancelar ou desfazer ações                        |
| Consistência e padrões               | Manter elementos semelhantes entre telas                   |
| Prevenção de erros                   | Solicitar confirmação antes de excluir                     |
| Reconhecimento em vez de memorização | Mostrar opções disponíveis na interface                    |
| Flexibilidade e eficiência           | Disponibilizar atalhos para usuários experientes           |
| Design minimalista                   | Evitar informações desnecessárias                          |
| Recuperação de erros                 | Apresentar mensagens que expliquem como corrigir problemas |
| Ajuda e documentação                 | Disponibilizar orientações de utilização                   |


Esses princípios ajudam a identificar problemas de usabilidade e orientar melhorias na interface.


---


## 5. Gestão Ágil de Projetos


### Kanban


Método visual de gerenciamento de atividades que permite acompanhar o andamento das tarefas de uma equipe.


Seus principais elementos são:

- **Colunas:** representam as etapas do trabalho.
- **Cartões:** representam as tarefas.
- **WIP (Work in Progress):** representa o trabalho em andamento.

Exemplo de fluxo:


A Fazer → Em Desenvolvimento → Testando → Concluído.


### Limite de WIP


Limita a quantidade de tarefas que podem permanecer em andamento simultaneamente.


Seus benefícios incluem:

- Redução da sobrecarga.
- Maior foco na conclusão das atividades.
- Identificação de bloqueios e gargalos.
- Melhor visualização do fluxo de trabalho.

### Scrum


Framework ágil utilizado para organizar o desenvolvimento de produtos por meio de ciclos de trabalho chamados Sprints.


**Papéis principais:**

- Product Owner: define e prioriza as funcionalidades do produto.
- Scrum Master: facilita o processo e auxilia na remoção de impedimentos.
- Time de Desenvolvimento: desenvolve os incrementos do produto.

**Conceitos importantes:**

- Product Backlog: lista priorizada de requisitos.
- Sprint: ciclo de desenvolvimento, geralmente de 2 a 4 semanas.
- Daily Scrum: reunião diária de aproximadamente 15 minutos.

**Cerimônias:**

- Planejamento.
- Reuniões diárias.
- Revisão.
- Retrospectiva.

---


## 6. Aplicação no Desenvolvimento de Software


Os conhecimentos apresentados podem ser relacionados em um fluxo de desenvolvimento:

1. Levantamento e documentação de requisitos.
2. Priorização das funcionalidades.
3. Definição dos objetivos e público-alvo.
4. Desenvolvimento dos protótipos.
5. Organização da Arquitetura da Informação.
6. Planejamento e distribuição das tarefas com Kanban.
7. Avaliação da interface utilizando as heurísticas de Nielsen.
8. Coleta de feedback e refinamento da solução.
9. Implementação e validação do sistema.

Essa organização permite compreender o problema antes de desenvolver, reduzindo retrabalho e melhorando a qualidade da solução.


---


## 7. Referências e ferramentas

- Figma — prototipagem e design de interfaces.
- Trello — gerenciamento visual de atividades.
- GitHub — versionamento e colaboração.
- Notion — documentação e organização do conhecimento.
- Jakob Nielsen — heurísticas de usabilidade.

**Contexto acadêmico:** Ciência da Computação — FECAP — 2º semestre de 2026.


_Documentação de estudos elaborada a partir do conteúdo trabalhado durante a graduação._

