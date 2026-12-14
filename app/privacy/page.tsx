export default function PrivacyPage() {
  return (
    <div className="pt-24 max-w-3xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">PRIVACY POLICY</p>
      <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-10">개인정보처리방침</h1>

      <div className="space-y-10 text-sm text-gray-300 leading-relaxed">
        <section>
          <p className="text-gray-400">
            DRIPWAY(이하 &ldquo;회사&rdquo;)는 「개인정보 보호법」 등 관련 법령에 따라 이용자의 개인정보를 보호하고
            이와 관련한 고충을 신속하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제1조 (수집하는 개인정보의 항목 및 수집 방법)</h2>
          <p className="mb-2">회사는 회원가입, 상품 주문, 배송, 고객 상담 등을 위해 아래 정보를 수집합니다.</p>
          <ul className="space-y-1 text-gray-400">
            <li>1. 필수항목: 이름, 이메일, 비밀번호, 연락처, 배송지 주소</li>
            <li>2. 선택항목: 마케팅 정보 수신 동의 여부</li>
            <li>3. 자동수집항목: IP 주소, 쿠키, 접속 로그, 기기 정보, 브라우저 정보</li>
            <li>4. 결제정보: 결제 수단, 승인 번호 등 결제 대행사로부터 전달받는 정보 (회사는 카드번호 등 민감 결제정보를 저장하지 않습니다)</li>
            <li>5. 수집 방법: 회원가입 및 주문서 작성, 고객센터 문의, 서비스 이용 과정에서의 자동 생성·수집</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제2조 (개인정보의 수집 및 이용 목적)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 회원 관리: 본인 확인, 회원제 서비스 제공, 불량회원 부정이용 방지</li>
            <li>2. 주문 및 배송: 상품 주문, 결제, 해외 소싱, 배송, 교환·반품 처리</li>
            <li>3. 고객 상담: 문의 응대, 불만 처리, 분쟁 해결</li>
            <li>4. 서비스 개선: 접속 통계 분석, 서비스 품질 개선</li>
            <li>5. 마케팅 활용: 신상품·이벤트 안내 (별도 동의를 받은 경우에 한함)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제3조 (개인정보의 보유 및 이용 기간)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 회사는 수집·이용 목적이 달성된 후 해당 정보를 지체 없이 파기합니다.</li>
            <li>2. 단, 관련 법령에 따라 아래 기간 동안 보존합니다.
              <ul className="mt-1 ml-4 space-y-1">
                <li>· 계약 또는 청약철회 등에 관한 기록: 5년 (전자상거래법)</li>
                <li>· 대금 결제 및 재화 공급에 관한 기록: 5년 (전자상거래법)</li>
                <li>· 소비자 불만 또는 분쟁 처리에 관한 기록: 3년 (전자상거래법)</li>
                <li>· 표시·광고에 관한 기록: 6개월 (전자상거래법)</li>
                <li>· 웹사이트 방문 기록: 3개월 (통신비밀보호법)</li>
              </ul>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제4조 (개인정보의 제3자 제공)</h2>
          <p className="mb-2">
            회사는 이용자의 개인정보를 원칙적으로 제3자에게 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.
          </p>
          <ul className="space-y-1 text-gray-400">
            <li>1. 이용자가 사전에 동의한 경우</li>
            <li>2. 법령의 규정에 의하거나 수사기관의 요청이 있는 경우</li>
            <li>3. 배송 업무 수행을 위해 필요한 최소한의 정보(이름, 연락처, 주소)를 택배사에 제공하는 경우</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제5조 (개인정보 처리의 위탁 및 국외 이전)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 회사는 원활한 서비스 제공을 위해 아래 업무를 위탁할 수 있습니다.
              <ul className="mt-1 ml-4 space-y-1">
                <li>· 결제 대행: 결제대행사(PG)</li>
                <li>· 배송: 국내외 택배사 및 물류 대행사</li>
                <li>· 호스팅: 클라우드 서비스 제공사</li>
              </ul>
            </li>
            <li>2. 레플리카 상품의 특성상 해외 소싱 및 배송을 위해 이름·연락처·주소 등 최소한의 정보가 해외 물류·소싱 업체에 이전될 수 있습니다.</li>
            <li>3. 회사는 위탁 계약 시 개인정보 보호 관련 사항을 규정하고 관리·감독합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제6조 (개인정보의 파기 절차 및 방법)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 파기 절차: 파기 사유가 발생한 개인정보를 선정하고, 개인정보 보호 책임자의 승인을 받아 파기합니다.</li>
            <li>2. 파기 방법: 전자적 파일 형태는 복구 불가능한 기술적 방법으로 삭제하며, 종이 문서는 분쇄하거나 소각합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제7조 (이용자의 권리 및 행사 방법)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 이용자는 언제든지 자신의 개인정보를 조회·수정·삭제하거나 처리 정지를 요청할 수 있습니다.</li>
            <li>2. 권리 행사는 고객센터를 통해 서면, 이메일 등으로 요청할 수 있으며, 회사는 지체 없이 조치합니다.</li>
            <li>3. 이용자가 개인정보 수정을 요청하는 경우, 본인 확인 절차 후 처리합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제8조 (쿠키의 운영 및 거부 방법)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 회사는 이용자에게 맞춤형 서비스를 제공하기 위해 쿠키를 사용할 수 있습니다.</li>
            <li>2. 이용자는 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.</li>
            <li>3. 쿠키 저장을 거부할 경우 일부 서비스 이용에 제한이 있을 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제9조 (개인정보의 안전성 확보 조치)</h2>
          <ul className="space-y-1 text-gray-400">
            <li>1. 관리적 조치: 내부 관리계획 수립, 정기적 교육</li>
            <li>2. 기술적 조치: 비밀번호 암호화, 접근 권한 관리, 보안 프로그램 운영</li>
            <li>3. 물리적 조치: 문서·저장매체 보관 장소의 접근 통제</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제10조 (개인정보 보호 책임자)</h2>
          <p className="mb-2">
            회사는 개인정보 처리에 관한 업무를 총괄하여 책임지고, 이용자의 불만 처리 및 피해 구제를 위해 아래와 같이 책임자를 지정합니다.
          </p>
          <p className="text-gray-400">
            성명: 김선재<br />
            연락처: 010-8690-4635
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제11조 (권익침해 구제 방법)</h2>
          <p className="text-gray-400">
            이용자는 개인정보 침해로 인한 구제를 받기 위해 개인정보 분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에
            분쟁 해결이나 상담을 신청할 수 있습니다.
          </p>
        </section>

        <section className="border-t border-white/10 pt-6">
          <p className="text-xs text-gray-500">
            부칙<br />
            본 개인정보처리방침은 2026년 1월 1일부터 시행합니다.<br /><br />
            대표: 김선재<br />
            대표 전화번호: 010-8690-4635
          </p>
        </section>
      </div>
    </div>
  );
}