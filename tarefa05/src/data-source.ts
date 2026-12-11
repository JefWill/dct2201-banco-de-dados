import 'reflect-metadata';
import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { Autor } from './entities/Autor';
import { Livro } from './entities/Livro';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mariadb',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USER ?? 'app_biblioteca',
  password: process.env.DB_PASS ?? 'AppBib2026!',
  database: process.env.DB_NAME ?? 'biblioteca',
  entities: [Autor, Livro],
  synchronize: false,
  logging: true,
});
