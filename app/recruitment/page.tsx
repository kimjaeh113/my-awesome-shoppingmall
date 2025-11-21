import Link from "next/link"
import { ArrowLeft, Briefcase, GraduationCap, Award, Users, Clock } from "lucide-react"

export default function RecruitmentPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                V
              </div>
              <Link href="/" className="font-bold text-lg tracking-tight hover:text-primary transition-colors">
                VESTURE
              </Link>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              홈으로
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              채용정보
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              함께 성장할 인재를 찾고 있습니다
            </p>
          </div>
        </div>
      </section>

      {/* Recruitment Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-border rounded-lg p-8 space-y-8">
            {/* Job Title */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-primary" />
                <h2 className="text-3xl font-bold">의료진(MD) 채용</h2>
              </div>
              <p className="text-muted-foreground text-lg">
                환자 중심의 의료 서비스를 제공할 수 있는 전문 의료진을 모집합니다.
              </p>
            </div>

            {/* Job Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">근무 형태</h3>
                  <p className="text-muted-foreground">정규직 (전일제)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">모집 인원</h3>
                  <p className="text-muted-foreground">상시 채용</p>
                </div>
              </div>
            </div>

            {/* Qualifications */}
            <div className="space-y-6 pt-6 border-t border-border">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold">자격 요건</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" />
                    필수 자격
                  </h4>
                  <ul className="space-y-2 ml-7 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>의사면허 소지자 (한국 의사면허 필수)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>전문의 자격증 소지 (해당 전문과 필수)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>의료법 및 관련 법규 준수 가능자</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>환자 중심의 의료 서비스 제공 가능자</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" />
                    우대 사항
                  </h4>
                  <ul className="space-y-2 ml-7 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>5년 이상 임상 경력 보유자</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>대학병원 또는 상급종합병원 근무 경력</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>연구 및 학술 활동 경험</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>의료진 간 협업 및 팀워크 능력</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1.5">•</span>
                      <span>환자 소통 및 상담 능력</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h3 className="text-2xl font-bold">주요 업무</h3>
              <ul className="space-y-2 ml-4 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>환자 진료 및 상담</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>진단 및 치료 계획 수립</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>의료 기록 작성 및 관리</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>다른 의료진과의 협진 및 컨설팅</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>의료진 교육 및 멘토링 (해당 시)</span>
                </li>
              </ul>
            </div>

            {/* Benefits */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h3 className="text-2xl font-bold">복리후생</h3>
              <ul className="space-y-2 ml-4 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>경쟁력 있는 급여 및 성과급</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>4대 보험 및 퇴직금</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>연차 및 휴가 제도</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>교육비 지원 및 학회 참가 지원</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5">•</span>
                  <span>건강검진 및 의료비 지원</span>
                </li>
              </ul>
            </div>

            {/* Application */}
            <div className="pt-6 border-t border-border">
              <div className="bg-muted/40 rounded-lg p-6 space-y-4">
                <h3 className="text-xl font-bold">지원 방법</h3>
                <p className="text-muted-foreground">
                  지원서는 이메일로 접수해주시기 바랍니다. 서류 전형 후 면접 일정을 개별적으로 안내드립니다.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold">이메일: recruitment@vesture.com</p>
                  <p className="text-sm text-muted-foreground">
                    제목: [의료진 채용] 성명_전문과
                  </p>
                </div>
              </div>
            </div>

            {/* Back Button */}
            <div className="pt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-primary hover:bg-muted transition-colors font-medium rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" />
                홈으로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

