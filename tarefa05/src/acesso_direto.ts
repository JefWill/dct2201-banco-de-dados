import dotenv from 'dotenv';
import mysql, { ResultSetHeader, RowDataPacket } from 'mysql2/promise';

dotenv.config();

interface LivroComAutorRow extends RowDataPacket {
  id: number;
  titulo: string;
  ano_publicacao: number;
  preco: string;
  autor: string;
  pais: string | null;
}

async function main(): Promise<void> {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'app_biblioteca',
    password: process.env.DB_PASS ?? 'AppBib2026!',
    database: process.env.DB_NAME ?? 'biblioteca',
  });

  console.log('=== PARTE A: ACESSO DIRETO VIA DRIVER (mysql2) ===');

  try {
    await connection.beginTransaction();

    // 1. Inserir novo autor com SQL parametrizado (proteção contra SQL Injection)
    const sqlInsertAutor =
      'INSERT INTO autores (nome, pais, ano_nascimento) VALUES (?, ?, ?)';
    const [autorResult] = await connection.execute<ResultSetHeader>(sqlInsertAutor, [
      'Ariano Suassuna',
      'Brasil',
      1927,
    ]);
    const novoAutorId = autorResult.insertId;
    console.log(`Autor inserido com ID=${novoAutorId}: Ariano Suassuna`);

    // 2. Inserir novo livro associado ao autor recém-criado com SQL parametrizado
    const sqlInsertLivro =
      'INSERT INTO livros (titulo, ano_publicacao, preco, autor_id) VALUES (?, ?, ?, ?)';
    const [livroResult] = await connection.execute<ResultSetHeader>(sqlInsertLivro, [
      'Auto da Compadecida',
      1955,
      42.0,
      novoAutorId,
    ]);
    console.log(
      `Livro inserido com ID=${livroResult.insertId}: Auto da Compadecida (autor_id=${novoAutorId})`
    );

    await connection.commit();

    // 3. Consulta relacional com INNER JOIN trazendo dados do livro e nome do autor
    const sqlJoin = `
      SELECT l.id, l.titulo, l.ano_publicacao, l.preco, a.nome AS autor, a.pais
      FROM livros l
      INNER JOIN autores a ON l.autor_id = a.id
      ORDER BY l.id DESC
      LIMIT 10
    `;
    const [rows] = await connection.execute<LivroComAutorRow[]>(sqlJoin);

    console.log('\n--- Últimos 10 livros (INNER JOIN) ---');
    for (const row of rows) {
      console.log(
        `[${row.id}] "${row.titulo}" (${row.ano_publicacao}) - R$ ${row.preco} | Autor: ${row.autor} (${row.pais ?? 'N/I'})`
      );
    }
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
}

main().catch((err) => {
  console.error('Erro na Parte A:', err);
  process.exit(1);
});
