# 
PostgreSQL


# PostgreSQL


O PostgreSQL é um sistema gerenciador de banco de dados relacional, conhecido por seus recursos de integridade, extensibilidade e suporte a diferentes tipos de dados.


Assim como o MySQL, utiliza SQL para criar estruturas, inserir informações, realizar consultas e administrar os dados. Apesar das semelhanças, existem diferenças na sintaxe e nos recursos específicos de cada SGBD.


## pgAdmin


O pgAdmin é uma ferramenta gráfica utilizada para administrar servidores PostgreSQL.


Ele permite visualizar a estrutura do banco de dados, executar comandos SQL, gerenciar tabelas e acompanhar informações sobre o servidor.


O pgAdmin não é o banco de dados em si. Ele funciona como uma interface para acessar e administrar o PostgreSQL.


## Organização no pgAdmin


A estrutura é organizada em uma hierarquia:


**Servers → Databases → Schemas → Tables**

- **Servers:** representa as conexões com servidores PostgreSQL.
- **Databases:** contém os bancos de dados disponíveis no servidor.
- **Schemas:** organizam objetos dentro de um banco de dados.
- **Tables:** armazenam os registros e suas colunas.

Um banco PostgreSQL pode possuir vários schemas. O schema `public` é bastante utilizado em projetos simples.


## Conectando ao servidor


Para acessar um servidor PostgreSQL no pgAdmin, é necessário configurar a conexão.


As informações mais comuns são:

- **Host name/address:** endereço do servidor, como `localhost` quando o banco está na própria máquina.
- **Port:** porta utilizada pelo PostgreSQL, normalmente `5432`.
- **Maintenance database:** banco utilizado inicialmente para estabelecer a conexão.
- **Username:** usuário do banco.
- **Password:** senha correspondente ao usuário.

Depois de conectar, os bancos e objetos disponíveis aparecem no painel de navegação.


## Query Tool


O Query Tool é o ambiente do pgAdmin para escrever e executar comandos SQL.


Ele permite:

- Executar consultas e comandos SQL.
- Visualizar os resultados em uma grade.
- Conferir mensagens de execução e erros.
- Trabalhar com diferentes bancos e schemas.
- Manter scripts SQL para reutilização.

Uma consulta simples pode ser executada diretamente no Query Tool:


```text
SELECT * FROM public.clientes;
```


O resultado aparece na área de dados, enquanto as mensagens de execução ajudam a identificar se o comando foi executado corretamente ou apresentou algum erro.


## Criando banco de dados e tabelas


No PostgreSQL, um banco pode ser criado pela interface gráfica ou por SQL:


```text
CREATE DATABASE loja;
```


Depois de abrir uma conexão com esse banco no pgAdmin, é possível criar tabelas:


```text
CREATE TABLE clientes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    ativo BOOLEAN DEFAULT TRUE
);
```


O tipo `BIGINT` armazena números inteiros maiores que os suportados por `INTEGER`.


`GENERATED ALWAYS AS IDENTITY` permite gerar automaticamente os identificadores dos registros.


## Tipos de dados comuns


Além dos tipos que também aparecem no MySQL, o PostgreSQL possui alguns recursos próprios.


| Tipo           | Utilização                                    |
| -------------- | --------------------------------------------- |
| `INTEGER`      | Números inteiros                              |
| `BIGINT`       | Inteiros maiores                              |
| `VARCHAR(n)`   | Texto com tamanho definido                    |
| `TEXT`         | Texto sem limite pequeno definido             |
| `NUMERIC(p,s)` | Valores numéricos com precisão                |
| `BOOLEAN`      | Verdadeiro ou falso                           |
| `DATE`         | Data                                          |
| `TIMESTAMP`    | Data e horário                                |
| `TIMESTAMPTZ`  | Data e horário com tratamento de fuso horário |
| `UUID`         | Identificadores universais                    |


## Diferenças importantes em relação ao MySQL


Algumas diferenças aparecem na criação das tabelas e nas consultas.


### 1. Identificadores automáticos


No MySQL, é comum utilizar:


```text
id INT AUTO_INCREMENT PRIMARY KEY
```


No PostgreSQL, pode ser utilizado:


```text
id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY
```


### 2. Pesquisa sem diferenciar maiúsculas e minúsculas


O PostgreSQL possui o operador `ILIKE`, que realiza uma busca textual sem diferenciar letras maiúsculas e minúsculas.


```text
SELECT *
FROM clientes
WHERE nome ILIKE '%ana%';
```


### 3. Retorno do registro inserido


O PostgreSQL possui `RETURNING`, que permite recuperar informações do registro inserido ou alterado.


```text
INSERT INTO clientes (nome, email)
VALUES ('Ana Silva', 'ana@email.com')
RETURNING id, nome;
```


Assim, é possível visualizar o identificador gerado sem precisar executar outra consulta.


## Visualizando e administrando tabelas


Pelo painel de navegação do pgAdmin, é possível acessar:

- **Columns:** mostra as colunas e seus tipos de dados.
- **Constraints:** exibe restrições como chaves primárias, estrangeiras e valores únicos.
- **Indexes:** apresenta os índices associados à tabela.
- **Sequences:** apresenta os objetos utilizados para gerar sequências numéricas.
- **View/Edit Data:** permite visualizar e editar os registros da tabela.

Essas opções facilitam a inspeção da estrutura e dos dados sem precisar consultar cada informação manualmente.


## Schemas e organização


O schema funciona como uma divisão lógica dentro de um banco de dados.


Por exemplo:


```text
CREATE SCHEMA vendas;
```


Uma tabela pode ser criada dentro desse schema:


```text
CREATE TABLE vendas.produtos (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco NUMERIC(10,2)
);
```


Quando uma tabela pertence a um schema específico, podemos utilizar o formato `schema.tabela` para identificá-la.


## PostgreSQL e aplicações Java


O PostgreSQL pode ser utilizado como banco de dados de aplicações Java por meio de drivers JDBC e ferramentas de persistência, como JPA e Hibernate.


Uma URL de conexão JDBC segue este formato:


```text
jdbc:postgresql://localhost:5432/nome_do_banco
```


Nela:

- `jdbc`: indica a API utilizada para a conexão.
- `postgresql`: identifica o tipo de banco.
- `localhost`: endereço do servidor.
- `5432`: porta padrão.
- `nome_do_banco`: banco ao qual a aplicação deseja se conectar.

As configurações de usuário e senha são informadas separadamente na aplicação.


## Observações importantes

- O PostgreSQL é o SGBD; o pgAdmin é a ferramenta gráfica de administração.
- Um servidor pode armazenar diversos bancos de dados.
- Cada banco pode conter diferentes schemas.
- O Query Tool permite executar comandos diretamente no banco selecionado.
- `IDENTITY` é uma alternativa moderna para gerar identificadores automaticamente.
- `RETURNING` facilita recuperar os dados de uma operação.
- A sintaxe SQL é parecida com a do MySQL, mas alguns recursos e comandos mudam.
