import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Livro } from './Livro';

@Entity('autores')
export class Autor {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  nome!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  pais!: string | null;

  @Column({ type: 'int', nullable: true })
  ano_nascimento!: number | null;

  @OneToMany(() => Livro, (livro) => livro.autor)
  livros!: Livro[];
}
