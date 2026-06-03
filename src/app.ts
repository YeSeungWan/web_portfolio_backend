import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool, { testDbConnection } from './db';

dotenv.config();

const app = express();

// 💡 포트 설정 레지스터 (.env에 PORT가 없으면 무조건 4000으로 강제 바인딩)
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ==========================================
// ✉️ [Contact 문의 제출 API]
// ==========================================
app.post('/api/contact', async (req, res) => {
  try {
    const { sender_name, sender_email, message } = req.body;

    // 인풋 가드 루틴: 필수 데이터가 누락되면 400 Bad Request 리턴
    if (!sender_name || !sender_email || !message) {
      res.status(400).json({ success: false, error: '이름, 이메일, 내용은 필수 항목입니다.' });
      return;
    }

    const query = `
      INSERT INTO contact_messages (sender_name, sender_email, message)
      VALUES ($1, $2, $3)
      RETURNING id, created_at;
    `;

    const result = await pool.query(query, [sender_name, sender_email, message]);
    console.log(`✉️ [NEW CONTACT] "${sender_name}"님이 보낸 메시지가 시놀로지 DB에 안전하게 기록되었습니다.`);

    res.status(201).json({ 
      success: true, 
      message: 'Contact message saved successfully.' 
    });
  } catch (error) {
    console.error('❌ [SERVER ERROR] 메시지 저장 중 치명적 오류 발생:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

// 서버 부팅 및 시놀로지 DB 커넥션 체크
app.listen(PORT, async () => {
  console.log(`🚀 [Server] 포트 ${PORT}에서 포트폴리오 관제 서버 가동 시작!`);
  await testDbConnection();
});