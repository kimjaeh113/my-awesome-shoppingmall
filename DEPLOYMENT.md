# 배포 가이드

이 프로젝트를 무료로 배포하는 방법을 안내합니다.

## 🚀 Vercel 배포 (가장 추천)

### 방법 1: GitHub 연동 (가장 쉬움)

1. **GitHub에 프로젝트 업로드**
   ```bash
   # Git 저장소 초기화 (아직 안 했다면)
   git init
   git add .
   git commit -m "Initial commit"
   
   # GitHub에 새 저장소 생성 후
   git remote add origin https://github.com/사용자명/저장소명.git
   git branch -M main
   git push -u origin main
   ```

2. **Vercel 배포**
   - [vercel.com](https://vercel.com) 접속
   - "Sign Up" → GitHub 계정으로 로그인
   - "Add New..." → "Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지됨)
     - Root Directory: `./my-app` (또는 프로젝트 루트)
   - "Deploy" 클릭
   - 약 2-3분 후 배포 완료!

3. **자동 배포 설정**
   - GitHub에 푸시할 때마다 자동으로 재배포됩니다
   - 각 배포마다 고유한 URL이 생성됩니다
   - 프로덕션 URL은 프로젝트 설정에서 커스텀 도메인 설정 가능

### 방법 2: Vercel CLI 사용

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리로 이동
cd my-app

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

## 🌐 Netlify 배포

1. **GitHub 저장소 준비** (위와 동일)

2. **Netlify 배포**
   - [netlify.com](https://netlify.com) 접속 및 가입
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: `cd my-app && npm install && npm run build`
     - Publish directory: `my-app/.next`
   - "Deploy site" 클릭

## 📦 배포 전 확인사항

### 1. 빌드 테스트
```bash
cd my-app
npm run build
```

빌드가 성공하는지 확인하세요.

### 2. 환경 변수 확인
현재 프로젝트는 특별한 환경 변수가 필요하지 않지만, 나중에 추가할 경우:
- Vercel: 프로젝트 설정 → Environment Variables
- Netlify: Site settings → Environment variables

### 3. 이미지 경로 확인
현재 일부 이미지 경로가 placeholder 형태입니다. 실제 이미지로 교체하거나 제거하세요.

## 🔧 문제 해결

### 빌드 에러 발생 시
```bash
# 로컬에서 빌드 테스트
cd my-app
npm run build

# 에러 확인 후 수정
```

### 배포 후 페이지가 보이지 않을 때
- 빌드 로그 확인
- 환경 변수 설정 확인
- Next.js 설정 확인 (`next.config.ts`)

## 📝 참고사항

- **무료 플랜 제한**:
  - Vercel: 무제한 프로젝트, 100GB 대역폭/월
  - Netlify: 100GB 대역폭/월, 300분 빌드 시간/월
  - 대부분의 개인 프로젝트에는 충분합니다

- **커스텀 도메인**:
  - Vercel과 Netlify 모두 무료로 커스텀 도메인 연결 가능
  - DNS 설정만 하면 됩니다

- **자동 배포**:
  - GitHub에 푸시하면 자동으로 재배포됩니다
  - Pull Request마다 미리보기 URL도 생성됩니다

