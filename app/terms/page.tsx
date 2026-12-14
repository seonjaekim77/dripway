export default function TermsPage() {
  return (
    <div className="pt-24 max-w-3xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">TERMS OF SERVICE</p>
      <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-10">이용약관</h1>

      <div className="space-y-10 text-sm text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">제1조 (목적)</h2>
          <p>
            본 약관은 DRIPWAY(이하 &ldquo;회사&rdquo;)가 운영하는 온라인 쇼핑몰의 이용과 관련하여
            회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제2조 (정의)</h2>
          <ul className="space-y-1">
            <li>1. &ldquo;몰&rdquo;이란 회사가 상품을 판매하기 위해 운영하는 온라인 사이트를 말합니다.</li>
            <li>2. &ldquo;이용자&rdquo;란 몰에 접속하여 본 약관에 따라 서비스를 이용하는 자를 말합니다.</li>
            <li>3. &ldquo;회원&rdquo;이란 몰에 회원등록을 하고 서비스를 지속적으로 이용할 수 있는 자를 말합니다.</li>
            <li>4. &ldquo;레플리카 상품&rdquo;이란 원 브랜드의 정품이 아닌, 디자인을 기반으로 제작·소싱된 복제 상품을 말합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제3조 (약관의 효력 및 변경)</h2>
          <ul className="space-y-1">
            <li>1. 본 약관은 몰 화면에 게시하거나 기타 방법으로 공지함으로써 효력이 발생합니다.</li>
            <li>2. 회사는 관련 법령을 위배하지 않는 범위에서 약관을 변경할 수 있습니다.</li>
            <li>3. 약관 변경 시 회사는 적용일자 및 변경사유를 명시하여 최소 7일 전 공지하며, 이용자에게 불리한 변경은 최소 30일 전 공지합니다.</li>
            <li>4. 변경된 약관에 동의하지 않는 회원은 회원 탈퇴를 요청할 수 있으며, 공지 기간 내 거부 의사를 표시하지 않으면 동의한 것으로 봅니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제4조 (회원가입 및 탈퇴)</h2>
          <ul className="space-y-1">
            <li>1. 이용자는 회사가 정한 절차에 따라 회원가입을 신청하고, 회사가 승낙함으로써 회원이 됩니다.</li>
            <li>2. 회사는 타인 명의 도용, 허위 정보 기재, 만 19세 미만 여부 확인이 필요한 경우 가입을 거절하거나 사후 해지할 수 있습니다.</li>
            <li>3. 회원은 언제든지 고객센터를 통해 탈퇴를 요청할 수 있습니다.</li>
            <li>4. 회원 탈퇴 시 미완료 주문·배송·환불 절차가 남아 있는 경우 해당 절차가 종료될 때까지 탈퇴가 제한될 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제5조 (상품 정보 및 레플리카 고지)</h2>
          <ul className="space-y-1">
            <li>1. 회사가 판매하는 모든 상품은 원 브랜드의 정품이 아닌 레플리카 상품임을 명시합니다.</li>
            <li>2. 상품 페이지의 브랜드명·디자인은 원 권리자의 상표 및 디자인을 지칭하며, 회사는 원 권리자와 아무런 제휴·후원·보증 관계가 없습니다.</li>
            <li>3. 레플리카 상품은 정품과 소재·봉제·컬러·마감·라벨 등에서 차이가 있을 수 있으며, 시즌·생산 배치에 따라 세부 디테일이 달라질 수 있습니다.</li>
            <li>4. 표기된 사이즈는 실측 기준이며, 측정 방법·위치에 따라 ±2~3cm의 오차가 발생할 수 있습니다.</li>
            <li>5. 모니터 해상도·조명·촬영 환경에 따라 실제 색상과 다르게 보일 수 있습니다.</li>
            <li>6. 위 3항부터 5항의 차이는 상품의 하자로 보지 않습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제6조 (주문 및 결제)</h2>
          <ul className="space-y-1">
            <li>1. 이용자는 몰에서 정한 절차에 따라 주문을 신청하고, 결제가 완료된 시점에 주문이 성립합니다.</li>
            <li>2. 회사는 주문 후 해외 소싱·검수·포장 절차를 진행하며, 품절·가격 오류·결제 오류 등이 확인된 경우 주문을 취소하고 결제 금액을 전액 환불할 수 있습니다.</li>
            <li>3. 회사는 재판매·도매·상업적 목적의 주문으로 판단되는 경우 주문을 거절하거나 취소할 수 있습니다.</li>
            <li>4. 이용자는 주문 시 정확한 배송지와 연락처를 기재해야 하며, 잘못된 정보로 인한 배송 사고는 이용자 부담입니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제7조 (배송)</h2>
          <ul className="space-y-1">
            <li>1. 배송은 주문 후 평균 7~14일 정도 소요되며, 해외 소싱·검수·통관 상황에 따라 지연될 수 있습니다.</li>
            <li>2. 배송비는 3,000원이며 5만원 이상 구매 시 무료배송입니다. 단, 제주 및 도서산간 지역은 추가 배송비가 발생할 수 있습니다.</li>
            <li>3. 천재지변, 통관 지연, 택배사 사정 등 회사의 통제를 벗어난 사유로 인한 배송 지연에 대해 회사는 책임을 지지 않습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제8조 (청약철회·교환·반품)</h2>
          <ul className="space-y-1">
            <li>1. 이용자는 상품 수령일로부터 7일 이내에 고객센터를 통해 청약철회를 요청할 수 있습니다.</li>
            <li>2. 단순 변심에 의한 반품·교환 시 왕복 배송비 및 해외 반송 실비는 이용자가 부담합니다.</li>
            <li>3. 다음 각 호의 경우 청약철회 및 반품이 제한됩니다.
              <ul className="mt-1 ml-4 space-y-1 text-gray-400">
                <li>① 착용·세탁·사용한 상품</li>
                <li>② 택(tag)·라벨·패키지를 제거하거나 훼손한 상품</li>
                <li>③ 오염·냄새·향수·화장품 등이 묻은 상품</li>
                <li>④ 구성품·사은품이 누락된 상품</li>
                <li>⑤ 수령 후 7일이 경과한 상품</li>
                <li>⑥ 해외 소싱 착수 후 단순 변심에 의한 주문 취소</li>
              </ul>
            </li>
            <li>4. 상품 불량·오배송의 경우 수령 후 7일 이내 접수 시 판매자 부담으로 교환 또는 환불합니다.</li>
            <li>5. 환불은 반품 상품이 회사에 도착하고 검수가 완료된 후 결제 수단에 따라 순차적으로 처리됩니다.</li>
            <li>6. 반품 시 이용자는 상품, 구성품, 패키지를 원 상태대로 포장하여 발송해야 하며, 포장 부실로 인한 추가 손상은 이용자 부담입니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제9조 (회원의 의무 및 금지행위)</h2>
          <ul className="space-y-1">
            <li>1. 회원은 계정 정보를 안전하게 관리할 책임이 있으며, 타인에게 양도·대여할 수 없습니다.</li>
            <li>2. 다음 행위는 금지됩니다.
              <ul className="mt-1 ml-4 space-y-1 text-gray-400">
                <li>① 허위 정보 등록 및 타인 명의 사용</li>
                <li>② 상품 정보·이미지·콘텐츠의 무단 복제·배포</li>
                <li>③ 몰의 정상 운영을 방해하는 행위</li>
                <li>④ 구매 후 상업적 재판매·도매 목적의 반복 주문</li>
              </ul>
            </li>
            <li>3. 회사는 회원이 본 조를 위반한 경우 사전 통지 후 이용을 제한하거나 회원 자격을 상실시킬 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제10조 (지식재산권 및 상표 면책)</h2>
          <ul className="space-y-1">
            <li>1. 몰 내 디자인, 문구, 이미지, 로고, 상품 촬영물의 저작권은 회사 또는 정당한 권리자에게 귀속됩니다.</li>
            <li>2. 몰에 표시된 브랜드명·상표·디자인은 각 원 권리자의 자산이며, 회사는 해당 권리를 주장하지 않습니다.</li>
            <li>3. 회사는 레플리카 상품의 판매 및 고지 과정에서 원 브랜드와의 공식 제휴·인증이 없음을 명확히 합니다.</li>
            <li>4. 이용자는 몰의 콘텐츠를 회사의 사전 서면 동의 없이 복제·수정·배포·상업적으로 이용할 수 없습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제11조 (서비스 중단 및 면책)</h2>
          <ul className="space-y-1">
            <li>1. 회사는 시스템 점검, 통신 장애, 천재지변, 불가항력적 사유로 서비스 제공을 일시 중단할 수 있습니다.</li>
            <li>2. 회사는 이용자의 귀책사유로 인한 손해에 대해 책임을 지지 않습니다.</li>
            <li>3. 회사는 레플리카 상품의 특성상 원 브랜드 정품과의 미세한 차이로 인한 단순 불만족에 대해 환불·보상 책임을 지지 않습니다.</li>
            <li>4. 회사의 책임은 해당 주문에서 회사가 실제 수령한 결제 금액을 한도로 합니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">제12조 (분쟁 해결 및 관할)</h2>
          <ul className="space-y-1">
            <li>1. 본 약관 및 서비스 이용과 관련한 분쟁은 대한민국 법률을 준거법으로 합니다.</li>
            <li>2. 분쟁이 발생한 경우 회사와 이용자는 성실히 협의하여 해결하며, 협의가 이루어지지 않은 경우 회사 본점 소재지를 관할하는 법원을 전속 관할로 합니다.</li>
          </ul>
        </section>

        <section className="border-t border-white/10 pt-6">
          <p className="text-xs text-gray-500">
            부칙<br />
            본 약관은 2026년 1월 1일부터 시행합니다.<br /><br />
            대표: 김선재<br />
            대표 전화번호: 010-8690-4635
          </p>
        </section>
      </div>
    </div>
  );
}