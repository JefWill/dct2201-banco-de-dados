import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Autor } from './Autor';

@Entity('livros')
export class Livro {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 150, nullable: false })
  titulo!: string;

  @Column({ type: 'int', nullable: true })
  ano_publicacao!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  preco!: string | null;

  @Column({ type: 'int', nullable: true })
  autor_id!: number | null;

  @ManyToOne(() => Autor, (autor) => autor.livros, { nullable: true })
  @JoinColumn({ name: 'autor_id' })
  autor!: Autor;
}
