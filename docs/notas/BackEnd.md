# BackEnd


# Fundamentos de Back-end


## O que é Back-end?


Back-end é a parte de uma aplicação responsável pelo processamento das regras de negócio, comunicação com o banco de dados, validação das operações e disponibilização de informações para o front-end.


Uma aplicação pode utilizar diferentes linguagens e frameworks para construir seu back-end.


## Entidades e persistência de dados


Uma entidade representa um elemento do domínio da aplicação que possui informações próprias e precisa ser armazenado ou identificado.


As entidades possuem atributos que representam suas informações e podem se relacionar com outras entidades.


## Tecnologias de Back-end


Existem diferentes tecnologias para desenvolver o back-end. É importante entender as diferenças entre elas.


### Node.js e Express

- **Node.js:** ambiente de execução que permite executar JavaScript fora do navegador.
- **Express:** framework utilizado com Node.js para construir aplicações web e APIs.
- **JavaScript:** linguagem utilizada para escrever a lógica da aplicação.

## Conceitos gerais


Independentemente da tecnologia utilizada, o back-end pode ser responsável por:

- Receber requisições do front-end.
- Validar os dados recebidos.
- Executar regras de negócio.
- Consultar e modificar dados no banco.
- Retornar respostas ao cliente.

**Importante:** Node.js é um ambiente de execução, enquanto Express é um framework utilizado para construir aplicações web com Node.js.


## Entidade ShortUrl


Uma entidade representa um elemento do domínio da aplicação que precisa ser armazenado e identificado.


No contexto de um encurtador de URLs, a entidade `ShortUrl` representa cada endereço cadastrado no sistema.


### Atributos iniciais

- `id`: identificador único do registro.
- `originalUrl`: endereço original informado pelo usuário.
- `shortCode`: código utilizado para acessar a versão encurtada.
- `createdAt`: data e hora em que o registro foi criado.

### Observação


O identificador de uma URL e o identificador de um usuário são coisas diferentes. Caso o sistema tenha contas de usuários, podemos criar uma entidade `User` e estabelecer um relacionamento entre ela e `ShortUrl`.


## Relacionamentos entre entidades


### 1. O que é modelagem de dados?


É o processo de identificar, organizar e definir as informações que um sistema precisa armazenar, incluindo suas entidades, atributos e relacionamentos.


### 2. Entidades principais


Uma entidade representa um elemento do domínio do sistema que possui informações próprias e precisa ser identificado.


Exemplo: em um sistema de encurtamento de URLs, podemos ter as entidades `User` e `ShortUrl`.


### 3. Relacionamento One-to-Many


Representa uma relação de um para muitos.


Um registro de uma entidade pode estar associado a vários registros de outra entidade.


Exemplo: um usuário pode cadastrar diversas URLs encurtadas, mas cada URL pertence a apenas um usuário.


### 4. Chave estrangeira (Foreign Key)


É um campo utilizado para estabelecer um relacionamento entre tabelas de um banco de dados relacional.


No relacionamento entre `User` e `ShortUrl`, a tabela `short_url` possui o campo `user_id`, que referencia o identificador do usuário proprietário da URL.


### 5. Estrutura inicial do sistema


User

- `id`
- `name`
- `email`
- `passwordHash`
- `createdAt`

ShortUrl

- `id`
- `originalUrl`
- `shortCode`
- `createdAt`
- `user`

### 6. Regras importantes

- Cada usuário possui seu próprio histórico de URLs.
- Cada URL encurtada pertence a um usuário.
- O código curto deve ser único.
- Senhas não devem ser armazenadas em texto puro.

### 7. Resumo


A modelagem de dados permite organizar as informações de um sistema antes da implementação. A definição correta das entidades e dos relacionamentos facilita a construção de aplicações organizadas e a manutenção do banco de dados.


## Entidades e relacionamentos


### 1. Entidade User


Representa os usuários cadastrados em um sistema.


Atributos comuns:

- `id`: identificador único.
- `name`: nome do usuário.
- `email`: endereço utilizado para identificação e login.
- `passwordHash`: representação protegida da senha por meio de hash.
- `createdAt`: data e hora do cadastro.

Regras importantes

- O e-mail deve ser único.
- Os campos obrigatórios não devem aceitar valores nulos.
- Senhas não devem ser armazenadas em texto puro.
- A normalização do e-mail ajuda a evitar cadastros duplicados.

### 2. Entidade ShortUrl


Representa uma URL cadastrada em um sistema de encurtamento.


Atributos comuns:

- `id`: identificador único.
- `originalUrl`: endereço original.
- `shortCode`: código utilizado no redirecionamento.
- `createdAt`: data e hora de criação.
- `user`: referência ao usuário proprietário.

### 3. Relacionamento One-to-Many


Representa uma relação de um para muitos.


Exemplo: um usuário pode possuir várias URLs cadastradas, mas cada URL pertence a um único usuário.


### 4. Chave estrangeira (Foreign Key)


É um campo utilizado para relacionar registros entre tabelas.


No relacionamento entre usuários e URLs, a tabela de URLs possui uma chave estrangeira chamada `user_id`, que referencia o identificador do usuário.


### 5. Segurança de senhas


Uma senha deve ser armazenada utilizando um algoritmo de hash apropriado, como BCrypt.


O hash permite verificar uma senha durante a autenticação sem guardar sua versão original.


### 6. Resumo


A modelagem de entidades permite representar os dados e relacionamentos de um sistema. A separação entre usuários e URLs possibilita implementar autenticação, histórico individual e controle de acesso aos registros.


### **Camadas de backend, ORM e migrações**


Um sistema pode separar sua arquitetura em apresentação, serviços e acesso a dados. A camada de serviços concentra as regras de negócio, enquanto a camada de acesso a dados abstrai a comunicação com o banco.


Spring gerencia objetos e suas dependências. Hibernate realiza o mapeamento entre objetos Java e tabelas relacionais (ORM). Liquibase controla as mudanças na estrutura do banco por meio de migrações (_changesets_). XML pode ser utilizado para configurações e mapeamentos, enquanto JSON é muito utilizado para troca de dados em APIs.


### **Abstração por interfaces**


Uma interface Java define um contrato que as implementações precisam seguir. Quando uma classe depende de uma interface, e não de uma implementação específica, podemos substituir a implementação sem necessariamente modificar a classe que utiliza esse contrato. Isso reduz o acoplamento e facilita a manutenção e evolução do sistema.


### **Injeção de dependências pelo construtor**


Na injeção de dependências pelo construtor, o Spring fornece os objetos necessários quando cria um componente. O construtor recebe essas dependências e as armazena nos atributos da classe. Isso evita que a classe precise criar e gerenciar manualmente os objetos de que depende.

