import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';

const connection = await mysql.createConnection({
  host: '127.0.0.1', // si estás dentro de docker
  user: 'ladmin',
  password: 'password123',
  database: 'Production',
  port: 3306
});

export const db = drizzle({client: connection});
