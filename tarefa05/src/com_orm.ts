import { AppDataSource } from './data-source';
import { Autor } from './entities/Autor';
import { Livro } from './entities/Livro';

async function main(): Promise<void> {
  console.log('=== PARTE B: MAPEAMENTO OBJETO-RELACIONAL (TypeORM) ===');

  await AppDataSource.initialize();

  try {
    const autorRepo = AppDataSource.getRepository(Autor);
    const livroRepo = AppDataSource.getRepository(Livro);

    // 1. Inserir 1 novo autor e 1 novo livro vinculados em transação via ORM
    const novoAutor = autorRepo.create({
      nome: 'Graciliano Ramos',
      pais: 'Brasil',
      ano_nascimento: 1892,
    });
    const autorSalvo = await autorRepo.save(novoAutor);

    const novoLivro = livroRepo.create({
      titulo: 'Vidas Secas',
      ano_publicacao: 1938,
      preco: '38.50',
      autor: autorSalvo,
    });
    const livroSalvo = await livroRepo.save(novoLivro);

    console.log(
      `\nEntidades persistidas via ORM: Autor(id=${autorSalvo.id}, nome="${autorSalvo.nome}") e Livro(id=${livroSalvo.id}, titulo="${livroSalvo.titulo}")`
    );

    // 2. Consulta com Eager Loading (JOIN único) evitando o problema N+1
    console.log('\n--- Consulta com Eager Loading (relations: { autor: true }) ---');
    const livrosComAutores = await livroRepo.find({
      relations: { autor: true },
      order: { id: 'DESC' },
      take: 10,
    });

    console.log('\n--- Últimos 10 livros carregados via ORM ---');
    for (const livro of livrosComAutores) {
      console.log(
        `[${livro.id}] "${livro.titulo}" (${livro.ano_publicacao}) - R$ ${livro.preco} | Autor: ${livro.autor?.nome ?? 'Sem autor'} (${livro.autor?.pais ?? 'N/I'})`
      );
    }
  } finally {
    await AppDataSource.destroy();
  }
}

main().catch((err) => {
  console.error('Erro na Parte B:', err);
  process.exit(1);
});
