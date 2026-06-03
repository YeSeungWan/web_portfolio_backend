import { Pool } from 'pg';
import dotenv from 'dotenv';

// .env 파일의 환경변수 로드
dotenv.config();


const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  connectionTimeoutMillis: 5000, 
  idleTimeoutMillis: 30000,
});

// 연결 확인 함수
export const testDbConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('⚡ [DB] 시놀로지 NAS PostgreSQL 데이터베이스 연결 성공!');
    client.release(); // 커넥션 반환
  } catch (error) {
    console.error('❌ [DB] 데이터베이스 연결 실패:', error);
  }
};

export default pool;