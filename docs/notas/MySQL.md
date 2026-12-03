# 
MySQL


O MySQL é um sistema gerenciador de banco de dados relacional (SGBD), utilizado para armazenar, organizar e consultar informações. Ele utiliza SQL para trabalhar com tabelas, registros e relacionamentos.


## MySQL Workbench


O MySQL Workbench é uma ferramenta gráfica que permite administrar bancos de dados MySQL sem precisar executar tudo pelo terminal.


Algumas funcionalidades importantes:

- **Connections:** permite configurar e acessar uma conexão com o servidor MySQL.
- **Schemas:** exibe os bancos de dados disponíveis e suas estruturas.
- **Tables:** permite visualizar as tabelas e suas colunas.
- **SQL Editor:** ambiente para escrever e executar comandos SQL.
- **Result Grid:** apresenta os resultados das consultas.
- **Administration:** reúne opções de gerenciamento do servidor, usuários e conexões.

Uma observação importante: o Workbench é a ferramenta de administração. O MySQL Server é quem realmente executa os comandos e armazena os dados.


## Criando um banco de dados


Para criar um banco, utilizamos `CREATE DATABASE`. Depois, `USE` seleciona qual banco será utilizado nas próximas operações.


```sql
CREATE DATABASE loja;
USE loja;
```


Também é possível listar os bancos disponíveis:


```sql
SHOW DATABASES;
```


Para visualizar as tabelas do banco selecionado:


```sql
SHOW TABLES;
```


## Criando tabelas


O comando `CREATE TABLE` cria uma tabela e define suas colunas, tipos de dados e restrições.


```sql
CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    cidade VARCHAR(50)
);
```


Tipos de dados utilizados com frequência:

- `INT`: números inteiros.
- `VARCHAR(n)`: textos com tamanho variável.
- `CHAR(n)`: textos com tamanho fixo.
- `TEXT`: textos maiores.
- `DECIMAL(p,s)`: números decimais com precisão definida.
- `DATE`: datas.
- `DATETIME`: data e horário.
- `BOOLEAN`: valores verdadeiro ou falso.

## Chaves e restrições


As constraints definem regras para os dados armazenados nas tabelas.

- `PRIMARY KEY`: identifica cada registro de maneira única.
- `FOREIGN KEY`: cria uma referência para a chave primária de outra tabela.
- `AUTO_INCREMENT`: gera automaticamente um novo número para a chave.
- `NOT NULL`: impede que a coluna receba valores nulos.
- `UNIQUE`: impede valores duplicados.
- `CHECK`: verifica se um valor respeita uma condição.
- `DEFAULT`: define um valor padrão quando nenhum valor é informado.

Exemplo de relacionamento entre tabelas:


```sql
CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT,
    FOREIGN KEY (id_cliente)
        REFERENCES clientes(id)
);
```


Nesse exemplo, cada pedido referencia um cliente cadastrado. A chave estrangeira impede que seja associado um cliente inexistente.


## Categorias dos comandos SQL


Os comandos SQL podem ser separados de acordo com sua finalidade:


| Categoria | Finalidade            | Comandos                     |
| --------- | --------------------- | ---------------------------- |
| DDL       | Definir estrutura     | `CREATE`, `ALTER`, `DROP`    |
| DML       | Manipular registros   | `INSERT`, `UPDATE`, `DELETE` |
| DQL       | Consultar informações | `SELECT`                     |
| DCL       | Controlar permissões  | `GRANT`, `REVOKE`            |
| TCL       | Controlar transações  | `COMMIT`, `ROLLBACK`         |


## Inserindo dados — INSERT


O comando `INSERT INTO` adiciona novos registros em uma tabela.


```sql
INSERT INTO clientes (nome, email, cidade)
VALUES ('Ana Silva', 'ana@email.com', 'Sao Paulo');
```


Também é possível inserir vários registros em um único comando:


```sql
INSERT INTO clientes (nome, email, cidade)
VALUES
('Bruno Costa', 'bruno@email.com', 'Campinas'),
('Carla Souza', 'carla@email.com', 'Santos');
```


É importante respeitar a ordem das colunas e dos valores informados. Textos e datas ficam entre aspas simples; números normalmente não precisam delas.


## Consultando dados — SELECT


O `SELECT` recupera informações armazenadas nas tabelas.


```sql
SELECT nome, cidade
FROM clientes;
```


Para buscar todas as colunas:


```sql
SELECT *
FROM clientes;
```


O `WHERE` permite filtrar os registros:


```sql
SELECT *
FROM clientes
WHERE cidade = 'Sao Paulo';
```


O `DISTINCT` elimina resultados repetidos:


```sql
SELECT DISTINCT cidade
FROM clientes;
```


O `ORDER BY` organiza os resultados:


```sql
SELECT *
FROM clientes
ORDER BY nome ASC;
```

- `ASC`: ordem crescente.
- `DESC`: ordem decrescente.

## Operadores de consulta


O `WHERE` pode utilizar diferentes operadores para filtrar os resultados.


| Operador    | Utilização                                  |
| ----------- | ------------------------------------------- |
| `=`         | Igualdade                                   |
| `<>`        | Diferente                                   |
| `>` e `<`   | Maior e menor                               |
| `>=` e `<=` | Maior ou igual e menor ou igual             |
| `AND`       | Todas as condições devem ser verdadeiras    |
| `OR`        | Pelo menos uma condição deve ser verdadeira |
| `NOT`       | Inverte uma condição                        |
| `BETWEEN`   | Verifica um intervalo                       |
| `IN`        | Verifica se um valor pertence a uma lista   |
| `LIKE`      | Pesquisa por padrão de texto                |
| `IS NULL`   | Verifica valores nulos                      |


O `LIKE` utiliza caracteres especiais:

- `%`: representa qualquer quantidade de caracteres.
- `_`: representa exatamente um caractere.

Exemplos:


```sql
-- Nomes que começam com A
SELECT * FROM clientes
WHERE nome LIKE 'A%';

-- Nomes que terminam com A
SELECT * FROM clientes
WHERE nome LIKE '%A';

-- Nomes que contêm a letra A
SELECT * FROM clientes
WHERE nome LIKE '%A%';
```


## Funções de agregação


As funções de agregação realizam cálculos sobre vários registros.


| Função    | Finalidade            |
| --------- | --------------------- |
| `COUNT()` | Conta registros       |
| `SUM()`   | Soma valores          |
| `AVG()`   | Calcula a média       |
| `MAX()`   | Retorna o maior valor |
| `MIN()`   | Retorna o menor valor |


Exemplo:


```sql
SELECT AVG(salario)
FROM funcionarios;
```


O `COUNT(*)` conta as linhas. Já `COUNT(coluna)` conta os valores não nulos daquela coluna.


## GROUP BY e HAVING


O `GROUP BY` agrupa registros que possuem valores iguais em uma ou mais colunas. É muito utilizado junto com funções de agregação.


```sql
SELECT cidade, COUNT(*)
FROM clientes
GROUP BY cidade;
```


O `HAVING` filtra os grupos depois do agrupamento:


```sql
SELECT cidade, COUNT(*)
FROM clientes
GROUP BY cidade
HAVING COUNT(*) > 2;
```


Uma diferença importante:

- `WHERE`: filtra registros antes do agrupamento.
- `HAVING`: filtra os grupos depois do agrupamento.

## Relacionando tabelas — JOIN


O `JOIN` permite consultar informações que estão distribuídas em tabelas relacionadas.


### INNER JOIN:


retorna somente os registros que possuem correspondência nas duas tabelas.


```sql
SELECT c.nome, p.id
FROM clientes c
INNER JOIN pedidos p
ON c.id = p.id_cliente;
```


### LEFT JOIN:


retorna todos os registros da tabela à esquerda, mesmo quando não existe correspondência na tabela à direita.


```sql
SELECT c.nome, p.id
FROM clientes c
LEFT JOIN pedidos p
ON c.id = p.id_cliente;
```


Uma utilização comum é encontrar registros sem correspondência:


```sql
SELECT c.nome
FROM clientes c
LEFT JOIN pedidos p
ON c.id = p.id_cliente
WHERE p.id IS NULL;
```


Nesse caso, a consulta retorna clientes que ainda não possuem pedidos.


## Subconsultas


Uma subconsulta é uma consulta SQL dentro de outra consulta. O resultado da consulta interna é utilizado como condição ou informação na consulta externa.


Exemplo: encontrar produtos com preço acima da média:


```sql
SELECT nome, preco
FROM produtos
WHERE preco > (
    SELECT AVG(preco)
    FROM produtos
);
```


Operadores utilizados em subconsultas:

- `IN`: verifica se um valor está presente no resultado da consulta interna.
- `NOT IN`: verifica se não está presente.
- `ANY`: permite comparar com pelo menos um dos valores retornados.
- `ALL`: exige que a comparação seja verdadeira para todos os valores retornados.

## Alterando a estrutura e os registros


O `ALTER TABLE` modifica a estrutura de uma tabela.


```sql
-- Adicionar uma coluna
ALTER TABLE clientes
ADD telefone VARCHAR(20);

-- Modificar o tipo de uma coluna
ALTER TABLE clientes
MODIFY COLUMN nome VARCHAR(150);
```


O `UPDATE` modifica registros existentes:


```sql
UPDATE clientes
SET cidade = 'Campinas'
WHERE id = 1;
```


O `DELETE` remove registros:


```sql
DELETE FROM clientes
WHERE id = 1;
```


É importante tomar cuidado com o `UPDATE` e o `DELETE` sem `WHERE`, pois eles podem afetar todos os registros da tabela.


## Removendo dados e tabelas


Existem diferenças importantes entre os comandos de exclusão:

- `DELETE`: remove registros e permite selecionar quais serão excluídos com `WHERE`.
- `TRUNCATE TABLE`: remove todos os registros da tabela.
- `DROP TABLE`: remove a própria tabela, incluindo sua estrutura.

## Transações


As transações permitem controlar um conjunto de operações no banco de dados.

- `COMMIT`: confirma as alterações realizadas na transação.
- `ROLLBACK`: desfaz alterações ainda não confirmadas.

São importantes para evitar que operações incompletas deixem os dados em um estado inconsistente.


## Observações importantes

- Uma tabela pode possuir uma chave primária e várias chaves estrangeiras.
- Uma chave estrangeira precisa referenciar uma chave ou conjunto de colunas válido na tabela relacionada.
- Em relacionamentos muitos-para-muitos, normalmente é utilizada uma tabela intermediária.
- O `JOIN` combina informações de tabelas; a chave estrangeira ajuda a definir a relação entre elas.
- `WHERE` e `HAVING` não são intercambiáveis.
- Antes de executar um `UPDATE` ou `DELETE`, é importante conferir a condição do `WHERE`.

O MySQL Workbench facilita a visualização das tabelas e a execução dessas operações, mas entender a SQL continua sendo essencial para trabalhar com o banco de dados.


## Modelagem Relacional


### O que é modelagem de dados?

- É o processo de identificar, organizar e definir as informações que um sistema precisa armazenar, incluindo suas entidades, atributos e relacionamentos.

### Entidades

- Uma entidade representa um elemento do domínio do sistema que possui informações próprias e precisa ser identificado.

Exemplos:

- Usuário
- Produto
- Pedido
- Categoria

Cada entidade possui atributos que representam suas informações.


### Chave primária (Primary Key)

- Identifica exclusivamente cada registro de uma tabela.
- Normalmente, é representada por um campo `id`.

### Chave estrangeira (Foreign Key)

- É um campo utilizado para estabelecer um relacionamento entre tabelas de um banco de dados relacional.
- A chave estrangeira referencia a chave primária de outra tabela.

### Relacionamento One-to-Many

- Representa uma relação de um para muitos.
- Um registro de uma entidade pode estar associado a vários registros de outra entidade.
- Exemplo: um usuário pode possuir diversas URLs cadastradas, mas cada URL pertence a apenas um usuário.

### Modelagem de entidades — exemplo


User

- `id`: identificador único.
- `name`: nome do usuário.
- `email`: endereço utilizado para identificação e login.
- `passwordHash`: representação protegida da senha.
- `createdAt`: data e hora do cadastro.

ShortUrl

- `id`: identificador único.
- `originalUrl`: endereço original.
- `shortCode`: código utilizado no redirecionamento.
- `createdAt`: data e hora de criação.
- `user`: referência ao usuário proprietário.

Esse exemplo representa um relacionamento One-to-Many: um usuário pode possuir várias URLs, mas cada URL pertence a um único usuário.


### Constraints e integridade dos dados


Constraints são restrições definidas no banco de dados para garantir que os dados armazenados respeitem determinadas regras.


Algumas importantes:

- `PRIMARY KEY`: identifica exclusivamente cada registro.
- `FOREIGN KEY`: estabelece relacionamentos entre tabelas.
- `UNIQUE`: impede valores duplicados em uma coluna ou combinação de colunas.
- `NOT NULL`: impede que uma coluna receba valor nulo.
- `CHECK`: verifica se um valor atende a uma condição definida.

Essas restrições ajudam a manter a integridade dos dados, mesmo quando uma validação da aplicação falha.


### Segurança de senhas

- Senhas não devem ser armazenadas em texto puro.
- Uma prática adequada é utilizar algoritmos de hash apropriados, como BCrypt, para armazenar uma representação protegida da senha.
- O hash permite verificar uma senha durante a autenticação sem precisar guardar sua versão original.

## Banco de Dados — Modelagem Relacional


### Chave primária (Primary Key)


Identifica exclusivamente cada registro de uma tabela.


### Chave estrangeira (Foreign Key)

- Estabelece um relacionamento entre registros de tabelas diferentes.

### Relacionamento One-to-Many

- Representa uma relação de um para muitos.
- Exemplo: um usuário pode possuir várias URLs encurtadas, mas cada URL pertence a apenas um usuário.

### Modelagem inicial de entidades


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

### Segurança de senhas

- Senhas não devem ser armazenadas em texto puro.
- Uma prática adequada é utilizar algoritmos de hash, como BCrypt, para armazenar uma representação protegida da senha.

---


## 5. Resumo

- Java fornece a linguagem e os recursos de orientação a objetos.
- Spring Boot facilita a criação e configuração das aplicações.
- JPA define os padrões de persistência de dados, enquanto Hibernate implementa esses padrões.
- O banco de dados relacional armazena as informações e estabelece os relacionamentos entre elas.
