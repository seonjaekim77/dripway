export default function ShippingPage() {
  return (
    <div className="pt-24 max-w-3xl mx-auto px-6 pb-24">
      <p className="text-xs tracking-[0.3em] text-[#ff1e1e] mb-4">SHIPPING & RETURNS</p>
      <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-10">
        배송 및 교환/반품
      </h1>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4 border-l-2 border-[#e50914] pl-3">배송 안내</h2>
        <ul className="space-y-2 text-gray-300 leading-relaxed text-sm">
          <li>· 주문 후 평균 <strong className="text-white">7~14일</strong> 정도 소요됩니다.</li>
          <li>· 해외 소싱 및 검수 절차를 거치므로 배송 기간이 다소 길어질 수 있습니다.</li>
          <li>· 배송비 3,000원 / 5만원 이상 구매 시 무료배송.</li>
          <li>· 제주 및 도서산간 지역은 추가 배송비가 발생할 수 있습니다.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4 border-l-2 border-[#e50914] pl-3">교환 및 반품 안내</h2>
        <ul className="space-y-2 text-gray-300 leading-relaxed text-sm">
          <li>· 상품 수령 후 <strong className="text-white">7일 이내</strong>에 고객센터로 접수해 주셔야 합니다.</li>
          <li>· <strong className="text-[#ff1e1e]">단순 변심으로 인한 환불은 불가합니다.</strong></li>
          <li>· 상품 불량, 오배송의 경우 교환 또는 환불이 가능합니다.</li>
          <li>· 교환/반품 시 착용 흔적, 세탁, 택 제거, 구성품 누락이 있는 경우 처리가 불가합니다.</li>
          <li>· 교환/반품 배송비는 고객 부담이며, 불량/오배송의 경우 판매자 부담입니다.</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4 border-l-2 border-[#e50914] pl-3">교환/반품 불가 사유</h2>
        <ul className="space-y-2 text-gray-300 leading-relaxed text-sm">
          <li>· 단순 변심 (색상·사이즈 변경 포함)</li>
          <li>· 수령 후 7일 초과</li>
          <li>· 착용·세탁·오염·훼손된 상품</li>
          <li>· 택(tag) 및 패키지 제거</li>
        </ul>
      </section>

      <section className="border-t border-white/10 pt-8">
        <h2 className="text-xl font-bold mb-4">고객센터</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          대표: 김선재<br />
          대표 전화번호: 010-8690-4635
        </p>
      </section>
    </div>
  );
}