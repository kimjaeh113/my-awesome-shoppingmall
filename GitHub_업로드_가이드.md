# 📤 GitHub 저장소에 업로드하기

**저장소 주소**: `https://github.com/kimjaeh113/my-awesome-shoppingmall.git`

---

## 🚀 단계별 업로드 방법

### 1단계: 터미널 열기

**PowerShell** 또는 **명령 프롬프트**를 엽니다.

- Windows 키 누르기 → "PowerShell" 또는 "cmd" 입력 → Enter

### 2단계: 프로젝트 폴더로 이동

터미널에 다음 명령어를 입력하고 Enter를 누르세요:

```bash
cd D:\Development\jaehyun\workspace\cursorworkspace\cursorstudy\v0enterprise\my-app
```

### 3단계: Git 저장소 초기화

```bash
git init
```

**이미 Git 저장소가 있다면** 이 단계는 생략해도 됩니다.

### 4단계: 모든 파일 추가

```bash
git add .
```

이 명령어는 프로젝트의 모든 파일을 Git에 추가합니다.

### 5단계: 커밋 만들기

```bash
git commit -m "Initial commit: VESTURE website"
```

커밋은 변경사항을 저장하는 것입니다. 메시지는 원하는 대로 변경 가능합니다.

### 6단계: GitHub 저장소 연결

```bash
git remote add origin https://github.com/kimjaeh113/my-awesome-shoppingmall.git
```

**⚠️ 만약 "remote origin already exists" 에러가 나면:**

```bash
# 기존 연결 제거
git remote remove origin

# 다시 연결
git remote add origin https://github.com/kimjaeh113/my-awesome-shoppingmall.git
```

또는 한 번에 변경:

```bash
git remote set-url origin https://github.com/kimjaeh113/my-awesome-shoppingmall.git
```

### 7단계: 브랜치 이름 설정

```bash
git branch -M main
```

### 8단계: GitHub에 업로드

```bash
git push -u origin main
```

---

## 🔐 인증 문제 해결

`git push` 할 때 사용자명과 비밀번호를 요구할 수 있습니다.

### 방법 1: Personal Access Token 사용 (추천)

1. **GitHub에서 토큰 생성**
   - [github.com](https://github.com) 로그인
   - 오른쪽 위 프로필 클릭 → **Settings**
   - 왼쪽 메뉴에서 **Developer settings**
   - **Personal access tokens** → **Tokens (classic)**
   - **Generate new token** → **Generate new token (classic)**
   - 설정:
     - **Note**: "Vercel 배포용" (아무거나 가능)
     - **Expiration**: 원하는 기간 선택 (예: 90 days)
     - ✅ **repo** 체크박스 선택 (모든 권한)
   - **Generate token** 클릭
   - **생성된 토큰을 복사** (다시 볼 수 없으니 꼭 복사!)

2. **토큰 사용하기**
   - `git push` 할 때:
     - **Username**: `kimjaeh113` (본인 GitHub 사용자명)
     - **Password**: 복사한 토큰을 붙여넣기

### 방법 2: GitHub Desktop 사용 (더 쉬움)

1. [desktop.github.com](https://desktop.github.com)에서 GitHub Desktop 다운로드
2. 설치 후 GitHub 계정으로 로그인
3. **File** → **Add Local Repository**
4. 프로젝트 폴더 선택: `D:\Development\jaehyun\workspace\cursorworkspace\cursorstudy\v0enterprise\my-app`
5. 왼쪽 상단 **"Publish repository"** 버튼 클릭
6. 저장소 이름 확인 후 **"Publish repository"** 클릭

---

## ✅ 업로드 확인

업로드가 완료되면:

1. [github.com/kimjaeh113/my-awesome-shoppingmall](https://github.com/kimjaeh113/my-awesome-shoppingmall) 접속
2. 파일들이 보이는지 확인
3. `my-app` 폴더 안에 프로젝트 파일들이 있는지 확인

---

## 🔄 이후 코드 수정할 때

코드를 수정한 후 다시 업로드하려면:

```bash
# 1. 프로젝트 폴더로 이동
cd D:\Development\jaehyun\workspace\cursorworkspace\cursorstudy\v0enterprise\my-app

# 2. 변경사항 추가
git add .

# 3. 커밋
git commit -m "수정 내용 설명"

# 4. GitHub에 업로드
git push
```

---

## ❓ 문제 해결

### 문제 1: "fatal: not a git repository"

**해결**: `git init` 명령어를 먼저 실행하세요.

### 문제 2: "remote origin already exists"

**해결**: 
```bash
git remote remove origin
git remote add origin https://github.com/kimjaeh113/my-awesome-shoppingmall.git
```

### 문제 3: "Authentication failed"

**해결**: Personal Access Token을 사용하세요 (위의 방법 1 참고)

### 문제 4: "error: failed to push some refs"

**해결**: 저장소에 이미 파일이 있다면:
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## 📝 다음 단계: Vercel 배포

GitHub에 업로드가 완료되면:

1. [vercel.com](https://vercel.com) 접속
2. GitHub 계정으로 로그인
3. **"Add New..."** → **"Project"**
4. `my-awesome-shoppingmall` 저장소 선택
5. **Root Directory**: `./my-app` 설정
6. **"Deploy"** 클릭

자세한 내용은 `VERCEL_배포_가이드.md` 파일을 참고하세요!

