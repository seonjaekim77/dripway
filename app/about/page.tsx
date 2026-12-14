import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="pt-24 pb-24">
      {/* HERO */}
      <section className="max-w-3xl mx-auto px-6 mb-24">
        <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">
          WHY DRIPWAY · 레플리카를 선택하는 이유
        </p>
        <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter leading-tight mb-8">
          정품 가격은
          <br />
          디자인값이 아니다.
          <br />
          <span className="text-[#ff1e1e]">희소성 세금</span>이다.
        </h1>
        <p className="text-gray-300 leading-relaxed mb-4">
          스트릿웨어 정품 가격은 옷 한 장의 원가로 설명되지 않는다.
          한정 수량, 드롭, 리셀, 캠페인 비용이 붙으면서 같은 옷이 몇 배로 뛴다.
        </p>
        <p className="text-gray-400 leading-relaxed">
          소비자는 옷값이 아니라 &ldquo;구하기 어려움&rdquo;에 돈을 낸다.
          DRIPWAY는 그 구조에서 로고 마크업을 걷어낸다.
        </p>
      </section>

      {/* 01 */}
      <section className="max-w-3xl mx-auto px-6 mb-20">
        <h2 className="text-2xl md:text-3xl font-black italic mb-5">
          01. 왜 그렇게 비싼가
        </h2>
        <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
          <p>
            정품 스트릿웨어는 발매가부터 높다. 여기에 한정 수량과 리셀 시장이 붙으면
            실제 거래 가격은 발매가의 몇 배까지 올라간다.
          </p>
          <p>
            결국 정품 구매자는 옷값이 아니라 <strong className="text-white">희소성 프리미엄</strong>을
            내는 셈이다. 같은 실루엣, 같은 그래픽인데 가격만 몇 배 차이 나는 이유가 거기에 있다.
          </p>
        </div>
      </section>

      {/* 02 */}
      <section className="max-w-3xl mx-auto px-6 mb-20">
        <h2 className="text-2xl md:text-3xl font-black italic mb-5">
          02. 옷을 만드는 건 어디서나 가능하다
        </h2>
        <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
          <p>
            글로벌 스트릿 브랜드 대부분도 해외 공장에서 생산한다.
            원단, 봉제, 프린트 공정은 이미 성숙해 있다.
          </p>
          <p>
            문제는 공정이 아니라, 그 공정에 붙는 브랜드 마크업이다.
            DRIPWAY는 같은 계열의 공정에서 원단 두께, 핏, 그래픽 질감을 잡는다.
          </p>
          <div className="border-l-2 border-[#e50914] pl-4 text-gray-400">
            우리가 맞추는 건 로고가 아니라 <strong className="text-white">핏과 원단, 실루엣</strong>이다.
          </div>
        </div>
      </section>

      {/* 03 카드 */}
      <section className="max-w-3xl mx-auto px-6 mb-20 grid md:grid-cols-2 gap-4">
        <div className="border border-white/10 p-6">
          <h3 className="text-lg font-bold mb-4">우리가 파는 것</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>· 옷의 실루엣과 핏</li>
            <li>· 헤비웨이트 원단의 질감</li>
            <li>· 스트릿 무드의 그래픽</li>
            <li>· 합리적인 가격의 착장 경험</li>
          </ul>
        </div>
        <div className="border border-white/10 p-6">
          <h3 className="text-lg font-bold mb-4">우리가 팔지 않는 것</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>· &ldquo;정품이다&rdquo;라는 거짓</li>
            <li>· 원 브랜드의 상표 권리</li>
            <li>· 희소성 프리미엄</li>
            <li>· 리셀러 마진</li>
          </ul>
        </div>
      </section>

      {/* 04 */}
      <section className="max-w-3xl mx-auto px-6 mb-20">
        <h2 className="text-2xl md:text-3xl font-black italic mb-5">
          03. 현명한 선택이란
        </h2>
        <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
          <p>
            옷은 결국 입고 나가는 물건이다. 몇 배의 프리미엄을 얹어 한 철 입고 마는 옷을
            사는 대신, 같은 무드와 핏을 훨씬 합리적인 가격에 여러 벌 갖추는 게
            스트릿을 오래 즐기는 방법이라고 본다.
          </p>
          <p>
            남는 돈은 다른 아이템에 쓰거나, 다음 시즌에 투자하면 된다.
            브랜드 로고를 위해 지갑을 비우는 것보다, 스타일을 위해 쓰는 게 낫다.
          </p>
        </div>
      </section>

      {/* 05 */}
      <section className="max-w-3xl mx-auto px-6 mb-20">
        <h2 className="text-2xl md:text-3xl font-black italic mb-5">
          04. 우리는 숨기지 않는다
        </h2>
        <div className="space-y-4 text-sm md:text-base text-gray-300 leading-relaxed">
          <p>
            DRIPWAY의 모든 상품은 원 브랜드 정품이 아닌 레플리카다.
            상품 페이지에도, 약관에도 그렇게 적혀 있다.
          </p>
          <p>
            우리는 원 브랜드와 제휴·후원 관계가 없고, 상표·디자인 권리는 원 권리자에게 있다.
            이 사실을 숨기지 않는 게 소비자에게 더 정직한 방식이라고 본다.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6">
        <div className="border border-white/10 p-8 md:p-12 text-center bg-neutral-950">
          <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">
            STREET CULTURE · REDEFINED
          </p>
          <h2 className="text-3xl md:text-4xl font-black italic mb-4">
            스트릿은 로고가 아니라 태도다.
          </h2>
          <p className="text-gray-400 mb-8">
            옷값만 내고, 태도는 당신이 산다.
          </p>
          <Link href="/shop" className="btn-blood inline-block px-8 py-4 rounded-sm">
            컬렉션 보러가기 →
          </Link>
        </div>
      </section>
    </div>
  );
}