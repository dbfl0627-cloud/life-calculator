/** 가이드(정보 글) 목록. 새 글은 여기에 추가하고 content.tsx에 본문을 넣으면 메뉴·sitemap·구조화 데이터에 자동 반영됩니다. */
export type GuideImage = 'steps' | 'salary' | 'stress' | 'ratio' | 'repay' | 'term' | 'rate' | 'grace' | 'cost' | 'tag' | 'switch' | 'capgain' | 'convert' | 'firsthome' | 'dsrstack' | 'checklist' | 'shield' | 'ratecut' | 'deposit' | 'rentcredit' | 'expiry' | 'year2027' | 'registry';
export type GuideMeta = { slug: string; title: string; description: string; date: string; updated?: string; tag: string; tools: string[]; image: GuideImage };

export const GUIDE_META: GuideMeta[] = [
  { slug: 'registry-check-before-jeonse', image: 'registry', tag: '전월세', title: '전세 계약 전 등기부등본 보는 법: 갑구·을구에서 확인할 것과 안전 비율 계산', description: '등기부등본(등기사항전부증명서)의 표제부·갑구·을구에서 무엇을 봐야 하는지, 가압류·신탁·근저당 같은 위험 신호와 채권최고액으로 실제 빚을 추정하는 법, 시세 대비 선순위 채권과 보증금 합계 비율을 계산하는 방법을 정리했습니다.', date: '2026-12-29', tools: ['/find-home/', '/'] },
  { slug: '2027-housing-changes', image: 'year2027', tag: '정책', title: '2027년 달라지는 주택대출·전세·세금 제도: 시행일과 내 돈 계산', description: '2027년부터 바뀌는 DSR 소득 산정, 1주택자 전세대출 보증비율, 지방 스트레스 DSR 연장, 월세 세액공제·종부세 공제·다주택자 양도세 중과 완화, 청약 부양가족 기준을 시행일 순서로 정리하고 금액 변화를 계산했습니다.', date: '2026-12-27', tools: ['/dsr/', '/', '/find-home/'] },
  { slug: 'jeonse-expiry-checklist', image: 'expiry', tag: '전월세', title: '전세 만기 6개월 전부터 할 일: 갱신·이사·보증금 돌려받기 체크리스트', description: '전세 계약 만료를 앞두고 계약갱신청구권 행사 기간, 묵시적 갱신, 이사할 때 보증금을 안전하게 돌려받는 순서와 임차권등기명령까지 시점별로 정리하고, 보증금이 오를 때 필요한 돈을 계산했습니다.', date: '2026-12-20', tools: ['/', '/find-home/'] },
  { slug: 'rent-tax-credit', image: 'rentcredit', tag: '세금', title: '월세 세액공제 받는 법: 대상·요건과 2027년 한도 1,400만원 계산', description: '총급여 8천만원 이하 무주택 근로자가 낸 월세의 15~17%를 세금에서 돌려받는 월세 세액공제의 대상, 주택 요건, 신청 방법과 2027년 한도 확대에 따른 월세별 공제액을 계산했습니다.', date: '2026-12-18', tools: ['/'] },
  { slug: 'contract-deposit-cancel', image: 'deposit', tag: '내 집 마련', title: '아파트 계약금·가계약금 해제 규칙: 언제까지, 얼마를 잃을까', description: '매매 계약 후 마음이 바뀌었을 때 매수인은 계약금을 포기하고, 매도인은 두 배를 돌려주고 계약을 해제할 수 있습니다. 중도금 이후 달라지는 점, 가계약금 분쟁, 계약서 특약까지 예시 금액과 함께 정리했습니다.', date: '2026-12-09', tools: ['/find-home/', '/'] },
  { slug: 'rate-cut-request-right', image: 'ratecut', tag: '금리', title: '금리인하요구권 쓰는 법: 신청 조건과 0.3%p가 만드는 차이', description: '취업·승진·소득 증가처럼 신용 상태가 좋아지면 은행에 대출 금리 인하를 요구할 수 있습니다. 신청 조건과 방법, 수용률, 금리가 0.3%p 내려갈 때 줄어드는 이자를 계산했습니다.', date: '2026-12-08', tools: ['/', '/dsr/'] },
  { slug: 'jeonse-guarantee-126-rule', image: 'shield', tag: '전월세', title: '전세보증보험 가입 가능한 보증금 계산법: 공시가격 126% 룰', description: 'HUG 전세보증금 반환보증에 가입하려면 보증금과 선순위 대출 합계가 공시가격의 126% 이하여야 합니다. 공시가격과 근저당 금액별로 가입 가능한 최대 보증금을 계산하고, 계약 전 확인할 순서를 정리했습니다.', date: '2026-12-07', tools: ['/find-home/', '/'] },
  { slug: 'balance-day-loan-checklist', image: 'checklist', tag: '내 집 마련', title: '계약부터 잔금일까지: 주담대 실행 체크리스트', description: '집을 계약한 뒤 잔금일까지 대출 신청 시기, 필요 서류, 하지 말아야 할 일, 잔금 당일 순서와 취득세 신고까지 시간 순서대로 정리하고 시점별 필요한 현금을 계산했습니다.', date: '2026-12-06', tools: ['/find-home/', '/dsr/', '/ltv/'] },
  { slug: 'dsr-what-counts', image: 'dsrstack', tag: '대출한도', title: 'DSR에 들어가는 빚, 빠지는 빚: 신용대출·마이너스통장이 한도를 깎는 크기', description: '신용대출은 5년, 마이너스통장은 한도 전액으로 계산되는 DSR 산정 방식과 제외되는 대출을 정리하고, 기존 빚에 따라 주담대 한도가 얼마나 줄어드는지 계산했습니다.', date: '2026-12-05', tools: ['/dsr/', '/'] },
  { slug: 'first-home-benefits', image: 'firsthome', tag: '내 집 마련', title: '생애최초 주택 구입 혜택: LTV 70%와 취득세 200만원 감면, 지켜야 할 조건', description: '생애최초 구입자의 LTV 상향(규제지역 40%→70%)과 대출 상한, 12억원 이하 주택 취득세 최대 200만원 감면, 6개월 전입·3년 내 매각 추징 같은 조건을 예시와 함께 정리했습니다.', date: '2026-12-04', tools: ['/ltv/', '/dsr/', '/find-home/'] },
  { slug: 'jeonse-to-monthly-rent-conversion', image: 'convert', tag: '전월세', title: '전세를 월세로 돌릴 때: 전월세 전환율 상한과 계약갱신청구권 계산법', description: '보증금 일부를 월세로 바꿀 때 법정 상한(기준금리 + 2%p)으로 월세를 계산하는 방법, 계약갱신청구권의 5% 인상 한도와 청구 기간, 월세 전환과 전세대출의 매달 부담 비교를 정리했습니다.', date: '2026-12-03', tools: ['/', '/find-home/'] },
  { slug: 'capital-gains-one-home', image: 'capgain', tag: '세금', title: '1주택 양도세 계산법: 12억 비과세와 장기보유특별공제, 2028년부터 달라지는 것', description: '1세대 1주택 비과세 요건, 12억원 초과 고가주택의 과세 대상 차익 계산, 장기보유특별공제가 2028·2029년 거주 중심으로 바뀌면 실제 거주 기간별로 세금이 얼마나 달라지는지 계산했습니다.', date: '2026-12-02', tools: ['/find-home/'] },
  { slug: 'presale-payment-schedule', image: 'cost', tag: '청약', title: '분양 아파트 자금 일정: 계약금·중도금·잔금은 언제 얼마가 필요할까', description: '분양 아파트는 계약금, 중도금, 잔금으로 나눠 돈을 냅니다. 분양가 6억원 예시로 단계별 필요 현금, 중도금 이자후불제 이자, 입주 때 잔금대출 한도와 부족 자금을 계산하는 방법을 정리했습니다.', date: '2026-12-01', tools: ['/find-home/', '/ltv/', '/dsr/'] },
  { slug: 'loan-size-by-income', image: 'salary', tag: '대출한도', title: '대출은 얼마까지 괜찮을까: DSR 한도 말고 생활비로 정하는 법', description: 'DSR 40%는 은행이 빌려줄 수 있는 최대치일 뿐입니다. 연소득 대비 상환 비율 25%·30%·40%로 대출 규모를 비교하고, 금리가 오를 때 버틸 수 있는 수준을 정하는 방법을 정리했습니다.', date: '2026-11-30', tools: ['/', '/dsr/', '/find-home/'] },
  { slug: 'subscription-score', image: 'steps', tag: '청약', title: '청약 가점 84점 계산법: 무주택기간·부양가족·통장 점수 정리', description: '무주택기간 32점, 부양가족 35점, 청약통장 가입기간 17점으로 이뤄진 청약 가점을 어떻게 계산하는지, 가구 유형별 예시와 자주 틀리는 부분까지 정리했습니다.', date: '2026-11-27', updated: '2026-12-27', tools: ['/find-home/', '/dsr/'] },
  { slug: 'jeonse-vs-buy-monthly-cost', image: 'cost', tag: '내 집 마련', title: '전세로 살까, 사서 살까: 1년 주거비 비교하는 법', description: '전세 보증금의 기회비용과 전세대출 이자, 매수 시 주담대 이자·취득세·중개보수를 1년 비용으로 바꿔 비교하고, 집값이 얼마나 올라야 매수가 유리한지 손익분기를 계산합니다.', date: '2026-11-25', tools: ['/', '/find-home/', '/dsr/'] },
  { slug: 'fixed-vs-variable-rate', image: 'rate', tag: '금리', title: '고정·변동·혼합·주기형 주담대, 금리 유형 고르는 법', description: '주택담보대출의 변동형, 혼합형, 주기형, 순수 고정형이 어떻게 다른지, 금리가 오를 때 10년간 이자가 얼마나 달라지는지와 스트레스 DSR 한도 차이까지 예시로 정리했습니다.', date: '2026-11-22', tools: ['/', '/dsr/'] },
  { slug: 'refinance-prepayment-fee', image: 'switch', tag: '금리', title: '대출 갈아타기 손익 계산법: 중도상환수수료와 이자 절감 비교', description: '주택담보대출을 더 낮은 금리로 갈아탈 때 중도상환수수료, 부대비용, 남은 기간에 따라 실제로 얼마가 남는지 계산하고 손익분기 시점을 확인하는 방법을 정리했습니다.', date: '2026-11-17', tools: ['/', '/dsr/'] },
  { slug: 'home-buying-plan', image: 'steps', tag: '내 집 마련', title: '내 집 마련 자금 계획 5단계: 대출한도부터 부대비용까지', description: 'LTV와 DSR로 대출한도를 확인하고, 필요 자금과 취득세·중개보수 같은 부대비용까지 순서대로 계산하는 내 집 마련 자금 계획법을 정리했습니다.', date: '2026-10-25', tools: ['/find-home/', '/ltv/', '/dsr/'] },
  { slug: 'salary-loan-limit', image: 'salary', tag: '대출한도', title: '연봉별 주택담보대출 한도 정리 (DSR 40% 기준)', description: '연봉 3천만원부터 1억원까지 DSR 40% 기준 주택담보대출 한도를 금리·기간별로 계산하고, 스트레스 DSR 적용 시 한도가 얼마나 줄어드는지 비교합니다.', date: '2026-10-25', tools: ['/dsr/', '/find-home/'] },
  { slug: 'stress-dsr', image: 'stress', tag: '대출규제', title: '스트레스 DSR이란? 단계별 적용과 한도 변화 쉽게 정리', description: '스트레스 DSR의 개념과 1·2·3단계 차이, 지역·금리유형별 반영 방식, 실제 대출한도가 얼마나 줄어드는지 예시로 설명합니다.', date: '2026-10-25', tools: ['/dsr/'] },
  { slug: 'ltv-dsr-dti', image: 'ratio', tag: '대출규제', title: 'LTV·DSR·DTI 차이 한 번에 정리', description: '주택담보대출 한도를 정하는 LTV, DSR, DTI가 각각 무엇을 기준으로 하는지, 실제 한도는 어떻게 정해지는지 예시와 함께 정리했습니다.', date: '2026-10-25', tools: ['/ltv/', '/dsr/'] },
  { slug: 'equal-payment-vs-principal', image: 'repay', tag: '상환방식', title: '원리금균등 vs 원금균등, 총 이자는 얼마나 차이 날까', description: '같은 금액을 빌려도 상환방식에 따라 월 상환액과 총 이자가 달라집니다. 3억원 대출 기준으로 두 방식을 숫자로 비교합니다.', date: '2026-10-25', tools: ['/'] },
  { slug: 'loan-term', image: 'term', tag: '상환방식', title: '대출기간 30년 vs 40년 vs 50년, 무엇이 유리할까', description: '대출기간을 늘리면 월 상환액은 줄지만 총 이자는 늘어납니다. 기간별 월 상환액, 총 이자, DSR 한도 변화를 비교합니다.', date: '2026-10-25', tools: ['/', '/dsr/'] },
  { slug: 'interest-rate-1p', image: 'rate', tag: '금리', title: '금리 1%p 차이, 총 이자는 얼마나 달라질까', description: '주택담보대출 금리가 1%p 오르거나 내리면 월 상환액과 총 이자, 대출한도가 얼마나 변하는지 실제 숫자로 계산했습니다.', date: '2026-10-25', tools: ['/', '/dsr/'] },
  { slug: 'grace-period', image: 'grace', tag: '상환방식', title: '거치기간, 이자만 내면 이득일까?', description: '거치기간을 두면 처음 몇 년은 이자만 내지만, 이후 상환액과 총 이자가 늘어납니다. 거치기간 유무에 따른 차이를 계산해 봤습니다.', date: '2026-10-25', tools: ['/'] },
  { slug: 'buying-costs', image: 'cost', tag: '내 집 마련', title: '아파트 살 때 드는 돈 총정리: 취득세·중개보수·부대비용', description: '아파트 구입 시 집값 외에 드는 취득세, 중개보수, 등기비용, 대출 관련 비용을 가격대별로 정리하고 얼마를 따로 준비해야 하는지 계산합니다.', date: '2026-10-25', tools: ['/find-home/'] },
  { slug: 'real-price-vs-kb', image: 'tag', tag: '시세', title: '실거래가와 시세(KB시세) 차이, 무엇을 봐야 할까', description: '국토교통부 실거래가와 KB시세가 어떻게 다른지, 대출한도와 매수 가격을 판단할 때 각각 어떻게 활용하면 좋은지 정리했습니다.', date: '2026-10-25', tools: ['/find-home/', '/ltv/'] },
];

export const guidePath = (slug: string) => `/guide/${slug}/`;

/** 가이드 목록 한 페이지당 글 수 */
export const GUIDES_PER_PAGE = 10;
/** 최신 글이 먼저: 날짜(수정일 우선) 내림차순, 같은 날짜면 목록에 적힌 순서대로 */
export const GUIDES_SORTED = GUIDE_META.map((g, i) => ({ g, i }))
  .sort((a, b) => (b.g.updated ?? b.g.date).localeCompare(a.g.updated ?? a.g.date) || a.i - b.i)
  .map(x => x.g);
export const guidePageCount = () => Math.max(1, Math.ceil(GUIDE_META.length / GUIDES_PER_PAGE));
export const guideListPath = (page: number) => page <= 1 ? '/guide/' : `/guide/page/${page}/`;
