import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ShoppingBag, Users, Award, Zap } from "lucide-react"

export default function Home() {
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
              <span className="font-bold text-lg tracking-tight">VESTURE</span>
            </div>
            <div className="hidden md:flex gap-8 items-center">
              <a href="#about" className="text-sm hover:text-primary transition-colors">
                컬렉션
              </a>
              <a href="#story" className="text-sm hover:text-primary transition-colors">
                스토리
              </a>
              <a href="#features" className="text-sm hover:text-primary transition-colors">
                특징
              </a>
              <a href="#contact" className="text-sm hover:text-primary transition-colors">
                연락처
              </a>
            </div>
            <button className="inline-flex items-center gap-2 text-sm font-medium">
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline">쇼핑</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-balance">
                  Style Elevated to Art
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-balance">
                  최고의 품질과 현대적 디자인이 만나 창조하는 프리미엄 의류. 당신의 개성을 표현하는 순간, VESTURE와
                  함께하세요.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#collections"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium rounded-lg"
                >
                  컬렉션 보기
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-border hover:border-primary/50 hover:bg-muted transition-colors font-medium rounded-lg"
                >
                  문의하기
                </Link>
              </div>
            </div>
            <div className="relative h-96 sm:h-[500px] rounded-lg overflow-hidden">
              <Image src="/luxury-fashion-apparel-collection-displayed-elegan.jpg" alt="Premium fashion collection" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section id="collections" className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-accent tracking-widest uppercase">우리의 컬렉션</span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 text-balance">핵심 라인업</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              각 시즌마다 엄선된 디자인과 소재로 새로운 스타일을 선보입니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "클래식 라인",
                desc: "시간을 초월한 우아함",
                image: "classic fashion timeless elegance minimalist style",
              },
              {
                title: "컨템포러리 라인",
                desc: "현대적 감각의 혁신",
                image: "contemporary fashion modern trendy urban wear",
              },
              {
                title: "프리미엄 라인",
                desc: "최고의 사치로움",
                image: "premium luxury fashion high-end designer apparel",
              },
            ].map((collection, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative h-64 sm:h-80 rounded-lg overflow-hidden mb-4 bg-secondary">
                  <Image
                    src={`/.jpg?height=400&width=300&query=${collection.image}`}
                    alt={collection.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold">{collection.title}</h3>
                <p className="text-muted-foreground mt-2">{collection.desc}</p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent mt-4 font-medium text-sm"
                >
                  자세히보기
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 sm:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
              <Image src="/fashion-design-studio-creative-process-artisans-wo.jpg" alt="Our story" fill className="object-cover" />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-sm font-semibold text-accent tracking-widest uppercase">우리의 이야기</span>
              <h2 className="text-4xl sm:text-5xl font-bold leading-tight">세 세대가 이어온 패션의 정통성</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                1985년 설립된 VESTURE는 패션에 대한 열정과 장인정신으로 시작되었습니다. 매 시즌마다 최고 품질의 소재를
                엄선하고, 세계 최고의 디자이너들과 협력하여 독특한 컬렉션을 선보입니다.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                우리는 단순히 옷을 만드는 것이 아닙니다. 우리는 삶의 순간을 담는 예술작품을 창조합니다.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-medium rounded-lg mt-4"
              >
                더 알아보기
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">우리의 약속</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              고객 만족과 품질을 최우선으로 하는 우리의 철학
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "최고의 품질",
                desc: "프리미엄 소재와 장인정신",
              },
              {
                icon: Users,
                title: "고객 중심",
                desc: "맞춤형 서비스와 지원",
              },
              {
                icon: Zap,
                title: "혁신 기술",
                desc: "최신 디자인 트렌드 적용",
              },
              {
                icon: ShoppingBag,
                title: "빠른 배송",
                desc: "전국 무료 배송 서비스",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="p-6 rounded-lg border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">새로운 시즌 컬렉션 출시</h2>
          <p className="text-lg mb-8 opacity-90">
            2025년 봄 시즌 컬렉션이 곧 출시됩니다. 지금 바로 구독하고 특별한 혜택을 받으세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="이메일 주소 입력"
              className="flex-1 max-w-sm px-4 py-3 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 border border-primary-foreground/20 focus:outline-none focus:border-primary-foreground/50"
            />
            <button className="px-8 py-3 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors font-medium rounded-lg whitespace-nowrap">
              구독하기
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-primary-foreground py-16 border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-foreground text-primary flex items-center justify-center font-bold text-sm rounded">
                  V
                </div>
                <span className="font-bold">VESTURE</span>
              </div>
              <p className="text-primary-foreground/80 text-sm">세 세대가 이어온 패션의 정통성과 혁신</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">제품</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    남성 컬렉션
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    여성 컬렉션
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    액세서리
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    세일
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">회사</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    회사소개
                  </a>
                </li>
                <li>
                  <Link href="/recruitment" className="hover:text-primary-foreground transition-colors">
                    채용정보
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    지속가능성
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    뉴스
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">고객지원</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    배송 정보
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    반품 정책
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors">
                    연락처
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-primary-foreground/80">
              <p>&copy; 2025 VESTURE. All rights reserved.</p>
              <div className="flex gap-6 mt-4 sm:mt-0">
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  개인정보처리방침
                </a>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  이용약관
                </a>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  쿠키 설정
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
