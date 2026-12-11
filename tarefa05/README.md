# Tarefa 05 — Acesso a Dados: Driver Direto (`mysql2`) e ORM (`TypeORM`)

Implementação em **TypeScript / Node.js** conectada ao banco `biblioteca` (MariaDB em contêiner Docker da Tarefa 03) utilizando o usuário de aplicação `app_biblioteca`.

## Estrutura

| Arquivo | Descrição |
|---|---|
| [`src/acesso_direto.ts`](src/acesso_direto.ts) | **Parte A**: Conexão direta com `mysql2/promise`, inserção transacional de autor e livro com SQL parametrizado (`?`) e consulta `INNER JOIN`. |
| [`src/entities/Autor.ts`](src/entities/Autor.ts) | **Parte B**: Entidade `Autor` mapeada declarativamente para a tabela `autores` (relacionamento `1:N`). |
| [`src/entities/Livro.ts`](src/entities/Livro.ts) | **Parte B**: Entidade `Livro` mapeada declarativamente para a tabela `livros` (`ManyToOne` para `Autor`). |
| [`src/data-source.ts`](src/data-source.ts) | Configuração do `DataSource` do TypeORM com `logging: true` para inspeção do SQL gerado. |
| [`src/com_orm.ts`](src/com_orm.ts) | **Parte B**: Persistência via repositório (`Data Mapper`) e consulta com *Eager Loading* (`relations: { autor: true }`), evitando o problema N+1. |
| [`.env.example`](.env.example) | Modelo das variáveis de ambiente de conexão (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`). |

## Pré-requisitos

1. Node.js 20+ e npm.
2. Banco `biblioteca` em execução no MariaDB (ver instruções em [`../tarefa03/`](../tarefa03/) e [`../README.md`](../README.md)).

## Como executar

```bash
cd tarefa05
cp .env.example .env
npm install
```

### Parte A — Driver Direto (`mysql2`)

```bash
npm run parte-a
```

### Parte B — ORM (`TypeORM` com `logging: true`)

```bash
npm run parte-b
```

### Verificação de tipos

```bash
npm run typecheck
```
