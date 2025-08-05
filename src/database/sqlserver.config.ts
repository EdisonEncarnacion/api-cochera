// src/database/sqlserver.config.ts

import * as dotenv from 'dotenv';
import * as sql from 'mssql';

dotenv.config();

export const sqlConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: '192.168.18.32\\SQLEXPRESS', // ← aquí la corrección
    port: parseInt(process.env.DB_PORT || '1433'),
    database: process.env.DB_NAME,
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  };

export async function testSqlConnection() {
  try {
    console.log('🔌 Intentando conectar a SQL Server...');
    const pool = await sql.connect(sqlConfig);
    console.log('✅ Conexión exitosa a SQL Server');
    return pool;
  } catch (err) {
    console.error('❌ Error al conectar a SQL Server:', err);
    throw err;
  }
}
