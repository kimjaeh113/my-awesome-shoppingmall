# 🚀 Vercel 배포 완전 초보 가이드

이 가이드는 처음 배포하는 분들을 위한 단계별 설명입니다.

## 📋 준비물

1. **GitHub 계정** (없으면 먼저 만들어야 합니다)
   - [github.com](https://github.com) 접속 → "Sign up" 클릭
   
2. **Git 설치** (컴퓨터에 Git이 없으면)
   - Windows: [git-scm.com/download/win](https://git-scm.com/download/win)
   - 설치 후 터미널에서 `git --version` 입력해서 확인

3. **프로젝트 코드** (이미 있음 ✅)

---

## 1단계: GitHub에 코드 업로드하기

### 1-1. GitHub에 새 저장소 만들기

1. [github.com](https://github.com)에 로그인
2. 오른쪽 위 **"+"** 버튼 클릭 → **"New repository"** 선택
3. 저장소 설정:
   - **Repository name**: `vesture-website` (원하는 이름으로 변경 가능)
   - **Description**: "VESTURE 패션 브랜드 웹사이트" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public이 필요)
   - ✅ **"Add a README file" 체크 해제** (이미 README가 있으므로)
   - ✅ **"Add .gitignore" 체크 해제** (이미 있음)
   - ✅ **"Choose a license" 선택 안 함**
4. **"Create repository"** 버튼 클릭

### 1-2. 컴퓨터에서 Git 저장소 초기화

**PowerShell 또는 명령 프롬프트를 열고** 다음 명령어를 순서대로 입력하세요:

```bash
# 1. 프로젝트 폴더로 이동
cd D:\Development\jaehyun\workspace\cursorworkspace\cursorstudy\v0enterprise\my-app

# 2. Git 저장소 초기화
git init

# 3. 모든 파일 추가
git add .

# 4. 첫 번째 커밋 만들기
git commit -m "Initial commit: VESTURE website"

# 5. GitHub 저장소 연결 (여기서 YOUR_USERNAME을 본인의 GitHub 사용자명으로 변경!)
git remote add origin https://github.com/YOUR_USERNAME/vesture-website.git

# 6. 메인 브랜치로 이름 변경
git branch -M main

# 7. GitHub에 업로드
git push -u origin main
```

**⚠️ 주의사항:**
- `YOUR_USERNAME`을 본인의 GitHub 사용자명으로 바꿔야 합니다
- 예: GitHub 사용자명이 `johndoe`라면 → `https://github.com/johndoe/vesture-website.git`
- `git push` 할 때 GitHub 로그인을 요구할 수 있습니다

### 1-3. GitHub 로그인 문제 해결

만약 `git push` 할 때 인증 오류가 나면:

**방법 A: Personal Access Token 사용 (추천)**
1. GitHub → 오른쪽 위 프로필 → **Settings**
2. 왼쪽 메뉴에서 **Developer settings**
3. **Personal access tokens** → **Tokens (classic)**
4. **Generate new token** → **Generate new token (classic)**
5. 설정:
   - Note: "Vercel 배포용"
   - Expiration: 원하는 기간 선택
   - ✅ **repo** 체크 (모든 권한)
6. **Generate token** 클릭
7. 생성된 토큰을 복사 (다시 볼 수 없으니 꼭 복사!)
8. `git push` 할 때 비밀번호 대신 이 토큰을 입력

**방법 B: GitHub Desktop 사용 (더 쉬움)**
1. [desktop.github.com](https://desktop.github.com)에서 GitHub Desktop 다운로드
2. 설치 후 GitHub 계정으로 로그인
3. File → Add Local Repository → 프로젝트 폴더 선택
4. 왼쪽 상단 "Publish repository" 버튼 클릭

---

## 2단계: Vercel 계정 만들기

1. [vercel.com](https://vercel.com) 접속
2. **"Sign Up"** 버튼 클릭
3. **"Continue with GitHub"** 선택 (GitHub 계정으로 로그인)
4. GitHub 권한 허용 클릭
5. Vercel 계정 생성 완료!

---

## 3단계: Vercel에 프로젝트 배포하기

### 3-1. 새 프로젝트 추가

1. Vercel 대시보드에서 **"Add New..."** 버튼 클릭
2. **"Project"** 선택

### 3-2. GitHub 저장소 선택

1. **"Import Git Repository"** 섹션에서
2. 방금 만든 GitHub 저장소 찾기 (`vesture-website` 또는 본인이 만든 이름)
3. 저장소 옆의 **"Import"** 버튼 클릭

### 3-3. 프로젝트 설정

Vercel이 자동으로 Next.js를 감지합니다. 확인할 사항:

- **Framework Preset**: `Next.js` (자동 선택됨)
- **Root Directory**: 
  - 만약 `my-app` 폴더 안에 프로젝트가 있다면: `./my-app` 입력
  - 프로젝트 루트에 있다면: `.` (기본값)
- **Build Command**: `npm run build` (자동 입력됨)
- **Output Directory**: `.next` (자동 입력됨)
- **Install Command**: `npm install` (자동 입력됨)

**대부분의 경우 자동 설정이 맞으니 그대로 두면 됩니다!**

### 3-4. 배포 시작

1. 설정 확인 후 **"Deploy"** 버튼 클릭
2. 배포가 시작됩니다 (약 2-3분 소요)
3. 진행 상황을 실시간으로 볼 수 있습니다

---

## 4단계: 배포 완료 확인

### 4-1. 배포 성공 확인

배포가 완료되면:
- ✅ "Congratulations! Your project has been deployed" 메시지
- 배포된 사이트 URL이 표시됩니다
  - 예: `https://vesture-website.vercel.app`
- **"Visit"** 버튼을 클릭하면 사이트가 열립니다!

### 4-2. 사이트 확인

1. 제공된 URL을 클릭하거나 브라우저에 입력
2. VESTURE 웹사이트가 정상적으로 보이는지 확인
3. 채용정보 페이지(`/recruitment`)도 확인해보세요

---

## 5단계: 자동 배포 설정 (이미 완료됨!)

좋은 소식: **이미 자동 배포가 설정되어 있습니다!**

- GitHub에 코드를 푸시하면 자동으로 Vercel이 재배포합니다
- Pull Request를 만들면 미리보기 URL도 자동 생성됩니다

### 코드 수정 후 재배포하는 방법

```bash
# 1. 코드 수정 후
cd D:\Development\jaehyun\workspace\cursorworkspace\cursorstudy\v0enterprise\my-app

# 2. 변경사항 추가
git add .

# 3. 커밋
git commit -m "설명: 무엇을 수정했는지"

# 4. GitHub에 푸시
git push

# 5. 자동으로 Vercel이 재배포합니다! (약 2-3분)
```

---

## 🔧 문제 해결

### 문제 1: 빌드 실패

**증상**: Vercel에서 빌드 에러 발생

**해결 방법**:
1. 로컬에서 먼저 테스트:
   ```bash
   cd my-app
   npm run build
   ```
2. 에러가 나면 수정 후 다시 푸시
3. Vercel 대시보드에서 빌드 로그 확인

### 문제 2: 사이트가 404 에러

**해결 방법**:
- Root Directory 설정 확인
- `my-app` 폴더 안에 있다면 Root Directory를 `./my-app`으로 설정

### 문제 3: 이미지가 안 보임

**해결 방법**:
- `public` 폴더에 이미지가 있는지 확인
- 이미지 경로가 올바른지 확인

### 문제 4: Git push가 안 됨

**해결 방법**:
- GitHub Personal Access Token 사용
- 또는 GitHub Desktop 사용

---

## 📝 추가 팁

### 커스텀 도메인 연결 (나중에)

1. Vercel 프로젝트 → **Settings** → **Domains**
2. 원하는 도메인 입력
3. DNS 설정 안내를 따르면 됩니다

### 환경 변수 설정 (필요한 경우)

1. Vercel 프로젝트 → **Settings** → **Environment Variables**
2. 변수 추가
3. 재배포하면 적용됩니다

---

## ✅ 체크리스트

배포 전 확인:
- [ ] GitHub 계정 있음
- [ ] Git 설치됨
- [ ] GitHub에 저장소 생성함
- [ ] 코드를 GitHub에 푸시함
- [ ] Vercel 계정 만들었음
- [ ] 프로젝트를 Vercel에 연결함
- [ ] 배포 완료 확인함

---

## 🎉 완료!

축하합니다! 이제 웹사이트가 전 세계 어디서나 접속 가능합니다!

질문이 있으면 언제든 물어보세요! 😊

