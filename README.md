# ⚙️ My Portfolio Web - Backend (Node.js)

Node.js(Express)와 시놀로지 나스(Synology NAS)의 웹 UI 환경을 기반으로 Docker 컨테이너 배포를 구축한 포트폴리오 프로젝트의 백엔드 저장소입니다.

## 📖 프로젝트 소개
- 본 저장소는 포트폴리오 웹사이트의 데이터 처리, 라우팅 및 데이터베이스(PostgreSQL) 연동을 담당하는 API 서버입니다.
- **펌웨어 개발자로서 상위 레이어의 백엔드 아키텍처를 이해하고, 효율적인 DB 커넥션 관리 및 컨테이너 기반의 자체 인프라 시스템을 통제하기 위해 진행했습니다.**

---

## 🛠 개발 환경 및 기술 스택
- **IDE**: Visual Studio Code, Windows PowerShell
- **Language & Runtime**: TypeScript, Node.js (Express)
- **Database**: PostgreSQL (Synology NAS Docker 환경 내 독립 구동)
- **Deployment**: Synology NAS Container Manager (Docker Web UI)

---

## 📂 파일 구조 (File Structure)
실제 프로젝트의 디렉터리 아키텍처는 아래와 같이 컴팩트하게 구성하여 관리하고 있습니다.

```text
my-portfolio-backend/
├── src/
│   ├── app.ts              # Express 서버 생성 및 미들웨어, 라우팅 초기화 엔트리 포인트
│   └── db.ts               # PostgreSQL 데이터베이스 커넥션 풀(Connection Pool) 제어 로직
├── .env                    # DB 접속 정보 등 로컬 환경 변수 관리 파일 (Git 추적 제외)
├── .gitignore              # node_modules, .env 등 민감 정보 필터링 설정
├── package-lock.json       # 의존성 트리에 대한 정확한 버전 고정 파일
├── package.json            # 프로젝트 의존성 라이브러리 및 실행 스크립트 설정 파일
└── tsconfig.json           # TypeScript 컴파일러 빌드 옵션 설정 파일
```

## 🏗 인프라 구축 및 배포 (Synology NAS Web UI)
외부 클라우드 서비스(AWS, GCP 등)를 사용하지 않고 자체 하드웨어 인프라를 제어했습니다.

Container Manager 연동: 시놀로지 DSM의 Container Manager 웹 UI를 활용하여 백엔드 웹 서비스와 PostgreSQL 데이터베이스를 가상화 컨테이너 환경에서 독립적이고 안정적으로 구동합니다.

포트 설정 및 매핑: 외부 프론트엔드 서비스와의 API 통신 및 데이터베이스 연동을 위해, NAS 호스트 포트와 컨테이너 내부 포트를 Container Manger UI 상에서 직관적으로 매핑하여 네트워크 인터페이스를 제어합니다.

## 🔐 주요 조치 사항 및 보안 설계
환경변수(Environment Variables) 보호: 데이터베이스 비밀번호, 포트 번호 등 민감한 자격 증명 정보가 소스 코드에 하드코딩되지 않도록 process.env 구조로 은닉화했습니다. 또한 .env 파일이 GitHub 원격 저장소에 노출되지 않도록 .gitignore 설정을 철저히 조치했습니다.

저장소 독립화 및 의존성 분리: 프론트엔드와 백엔드의 소스 코드를 완전히 분리된 레포지토리로 운영함으로써, 인프라의 결합도를 낮추고 독립적인 배포 및 빌드 효율성을 확보했습니다.
