{
/* ---------- 상수 (단위 mm, 원본 PDF 실측) ---------- */
const PT = 25.4 / 72;
const PX = 96 / 25.4;                 // 1mm = px
const COL = [12, 72.6, 133.2, 193.8, 254.4], CW = 56.6, LH = 5.6;
const INK = '#231f20', CRIM = '#8b0029', BLUE = '#009acd', GREY = '#bfc1c2';
const AD_BOX = { x: 12, y: 327.4, w: 299, h: 125 };
const DATE = '2027-02-25', NO = '2056';
const AD_HOUSE = 'ad/kunews_ad.jpg';                  // 고대신문 기본 광고 이미지(data URL 또는 파일 경로)
const NAV_S = ['보도', '특집', '대학', '사회', '문화', '사람들'], NAV_P = ['2', '5', '8', '14', '17', '20'];   // 섹션·면 고정
const CHEER = '제120회 졸업생 여러분들을 축하합니다!';

// 레이아웃: 본문 프레임 [단, 시작줄 k0, 끝줄 k1], 기준선 = grid + 5.6k
const LAY = {
  r2: { name: '2단사진', grid: 104.4, top: { x: 12, w: 238.4, b: 87.6 }, sub: 105.0,
        main: [[0,5,38],[1,0,38],[2,21,38],[3,21,38]],
        p1: { x: 133.2, y: 107, w: 117.2, h: 87.8, rt: 101.9, rb: 212.9 },
        side: { t5: true, fr: [[4,0,38]] }, ad: true },
  r3: { name: '3단사진+우측', grid: 104.4, top: { x: 12, w: 238.4, b: 87.6 }, sub: 105.0,
        main: [[0,5,38],[1,22,38],[2,22,38],[3,22,38]],
        p1: { x: 72.6, y: 107, w: 177.8, h: 93.8, rt: 101.9, rb: 218.9 },
        side: { t5: true, fr: [[4,0,38]] }, ad: true },
  b3: { name: '3단사진+하단', grid: 104.4, top: { x: 12, w: 299, b: 87.6 }, sub: 105.0,
        main: [[0,5,27],[1,17,27],[2,17,27],[3,17,27],[4,0,27]],
        p1: { x: 72.6, y: 101.4, w: 177.8, h: 81.6, lines: 1 },
        rules: [[12, 311, 262.1]],
        side: { one: { x: 12, w: 299, b: 277.0 }, fr: [[0,33,38],[1,33,38],[2,33,38],[3,33,38],[4,33,38]] }, ad: true },
  two: { name: '3단사진 응용', grid: 104.4, top2: { x: 12, w: 117.2, b: [87.6, 107.6] }, sub: 127.4,
        main: [[0,9,38],[1,4,38]],
        p1: { x: 133.2, y: 77.2, w: 177.8, h: 112.4, rb: 206.1 },
        side: { one: { x: 133.2, w: 177.8, b: 220.8 }, sub: { x: 133.2, b: 233.6 }, fr: [[2,28,38],[3,23,38],[4,23,38]] }, ad: true },
  grad: { name: '5단사진', grid: 245.6, head: 'grad', top: { x: 12, w: 299, b: 231.4 }, sub: 246.2,
        main: [[0,5,36],[1,0,36],[2,0,36]],
        p1: { x: 12, y: 60.3, w: 299, h: 148.3, lines: 1 },
        p2: { x: 193.8, y: 242.6, w: 117.2, h: 194.5 }, ad: false }
};
const ORDER = ['r2', 'r3', 'b3', 'two', 'grad'];
const boxOf = k => k === 'ad' ? AD_BOX : LAY[S.layout][k];

// 예시 본문: 원래 기사(고대신문 2035호)를 레이아웃마다 단을 채우는 문장까지 (2단사진·5단사진은 원문이 짧아 두 문단을 덧붙임)
const BODY_SAMPLE = {
 "r2": "본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.\n본교 서울캠 인근 상권은 학교와 가깝고 식당의 평균 음식 가격이 저렴한 편이지만, 학생식당을 완전히 대체할 수 없다는 의견도 나온다. 박승찬(사범대 영교25) 씨는 “상권이 잘 형성돼 있지만 모든 끼니를 해결하기에는 음식 가격이 부담스럽다”며 “음식점 대기 시간과 수업 시간표 등을 고려할 때 학생식당은 좋은 선택지”라고 말했다. 임 씨는 “학교 밖으로 나가지 않아 시간을 절약할 수 있다”며 “특히 시험 기간에 학생식당을 자주 이용한다”고 했다.\n학교 측은 학생식당 위탁 업체의 재정 부담을 줄이고자 노력한다고 밝혔다. 경영지원팀은 “안정적인 운영을 위해 근 4년간 학생식당 임대료를 인상하지 않았다”며 “학생회관 학생식당, 자연계 학생식당, 의과대학본관 식당의 전반적인 이용률은 증가하는 추세”라고 했다. 자연계 학생식당에는 2018년부터 6년간 임대료를 면제했으며 학생회관 학생식당에는 2025년부터 5년간 임대료를 면제할 예정이다. 안암학사 식당 역시 임대료를 면제받고 있다.\n박선후(사범대 가교24) 씨는 “매번 외식하기엔 가격이 부담되고 편의점으로 끼니를 때우자니 영양이 우려된다”며 “학생식당이 양질의 식사를 계속 제공해 주면 좋겠다”고 말했다.\n교우회관 학생식당이 문을 닫은 뒤 점심시간이면 학생들은 정문 밖 식당가로 발걸음을 옮긴다. 수업 사이 쉬는 시간이 짧은 날에는 편의점에서 간단히 끼니를 때우는 학생도 적지 않다.\n학생식당은 값싼 한 끼 이상의 의미를 지닌다는 목소리도 있다. 강의실과 가까운 곳에서 친구들과 함께 식사하며 쉬어 가는 공간이라는 것이다. 남은 학생식당들이 가격과 품질을 함께 지킬 수 있을지에 학생들의 관심이 쏠린다. 교우회관 식당이 있던 자리가 어떤 공간으로 바뀔지도 학생들이 지켜보는 대목이다.",
 "r3": "본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.\n본교 서울캠 인근 상권은 학교와 가깝고 식당의 평균 음식 가격이 저렴한 편이지만, 학생식당을 완전히 대체할 수 없다는 의견도 나온다. 박승찬(사범대 영교25) 씨는 “상권이 잘 형성돼 있지만 모든 끼니를 해결하기에는 음식 가격이 부담스럽다”며 “음식점 대기 시간과 수업 시간표 등을 고려할 때 학생식당은 좋은 선택지”라고 말했다. 임 씨는 “학교 밖으로 나가지 않아 시간을 절약할 수 있다”며 “특히 시험 기간에 학생식당을 자주 이용한다”고 했다.\n학교 측은 학생식당 위탁 업체의 재정 부담을 줄이고자 노력한다고 밝혔다. 경영지원팀은 “안정적인 운영을 위해 근 4년간 학생식당 임대료를 인상하지 않았다”며 “학생회관 학생식당, 자연계 학생식당, 의과대학본관 식당의 전반적인 이용률은 증가하는 추세”라고 했다. 자연계 학생식당에는 2018년부터 6년간 임대료를 면제했으며 학생회관 학생식당에는 2025년부터 5년간 임대료를 면제할 예정이다.",
 "b3": "본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.\n본교 서울캠 인근 상권은 학교와 가깝고 식당의 평균 음식 가격이 저렴한 편이지만, 학생식당을 완전히 대체할 수 없다는 의견도 나온다. 박승찬(사범대 영교25) 씨는 “상권이 잘 형성돼 있지만 모든 끼니를 해결하기에는 음식 가격이 부담스럽다”며 “음식점 대기 시간과 수업 시간표 등을 고려할 때 학생식당은 좋은 선택지”라고 말했다. 임 씨는 “학교 밖으로 나가지 않아 시간을 절약할 수 있다”며 “특히 시험 기간에 학생식당을 자주 이용한다”고 했다.\n학교 측은 학생식당 위탁 업체의 재정 부담을 줄이고자 노력한다고 밝혔다. 경영지원팀은 “안정적인 운영을 위해 근 4년간 학생식당 임대료를 인상하지 않았다”며 “학생회관 학생식당, 자연계 학생식당, 의과대학본관 식당의 전반적인 이용률은 증가하는 추세”라고 했다.",
 "two": "본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.",
 "grad": "본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.\n본교 서울캠 인근 상권은 학교와 가깝고 식당의 평균 음식 가격이 저렴한 편이지만, 학생식당을 완전히 대체할 수 없다는 의견도 나온다. 박승찬(사범대 영교25) 씨는 “상권이 잘 형성돼 있지만 모든 끼니를 해결하기에는 음식 가격이 부담스럽다”며 “음식점 대기 시간과 수업 시간표 등을 고려할 때 학생식당은 좋은 선택지”라고 말했다. 임 씨는 “학교 밖으로 나가지 않아 시간을 절약할 수 있다”며 “특히 시험 기간에 학생식당을 자주 이용한다”고 했다.\n학교 측은 학생식당 위탁 업체의 재정 부담을 줄이고자 노력한다고 밝혔다. 경영지원팀은 “안정적인 운영을 위해 근 4년간 학생식당 임대료를 인상하지 않았다”며 “학생회관 학생식당, 자연계 학생식당, 의과대학본관 식당의 전반적인 이용률은 증가하는 추세”라고 했다. 자연계 학생식당에는 2018년부터 6년간 임대료를 면제했으며 학생회관 학생식당에는 2025년부터 5년간 임대료를 면제할 예정이다. 안암학사 식당 역시 임대료를 면제받고 있다.\n박선후(사범대 가교24) 씨는 “매번 외식하기엔 가격이 부담되고 편의점으로 끼니를 때우자니 영양이 우려된다”며 “학생식당이 양질의 식사를 계속 제공해 주면 좋겠다”고 말했다.\n교우회관 학생식당이 문을 닫은 뒤 점심시간이면 학생들은 정문 밖 식당가로 발걸음을 옮긴다. 수업 사이 쉬는 시간이 짧은 날에는 편의점에서 간단히 끼니를 때우는 학생도 적지 않다.\n학생식당은 값싼 한 끼 이상의 의미를 지닌다는 목소리도 있다. 강의실과 가까운 곳에서 친구들과 함께 식사하며 쉬어 가는 공간이라는 것이다. 남은 학생식당들이 가격과 품질을 함께 지킬 수 있을지에 학생들의 관심이 쏠린다. 교우회관 식당이 있던 자리가 어떤 공간으로 바뀔지도 학생들이 지켜보는 대목이다."
};
const SIDE_SAMPLE = {
 "r2": "제119회 학위수여식이 지난달 25일 서울캠퍼스 인촌기념관 대강당에서 열렸다. 이번 학위수여식에서는 학부 3885명과 대학원 석사과정 2156명, 박사과정 461명을 합쳐 총 6502명이 학위를 받았다. 김동원 총장은 “사회인으로서 첫 발걸음을 내딛는 졸업생을 응원한다”며 “호연지기의 의지를 이어받아 목표를 이루길 바란다”고 했다. 승명호 교우회장은 “졸업 후에도 교우로서 자부심과 책임감을 가지길 바란다”고 축사했다. 김설지(생명대 환경생태22) 씨는 “대학에서 생활하면서 가치와 다짐을 지키는 게 어렵다는 것을 깨달았다”며 “세상에서도 매 순간의 선택과 태도로 스스로를 증명하겠다”고 답사했다. 이준민(대학원·의과학과) 씨는 “학교를 떠난 후에도 취업과 직장생활 모두 열심히 할 것”이라고 말했다.\n지난달 27일에는 2026학년도 입학식이 서울캠 화정체육관에서 열렸다. 신입생과 학부모, 교무위원 포함 5000여 명 이상이 화정체육관에 모였다. 이번 입학식에는 세종캠 학생도 다수 참석했다. 입학식 당일 세종캠 새내기새로배움터 행사 장소에서 서울캠으로 향하는 버스 교통편이 마련됐기 때문이다. 동아리와 응원단의 특별공연도 펼쳐졌다. 관악부를 시작으로 합창단, 정경대 댄스 동아리 와일드아이즈가 무대를 꾸몄다. 응원단은 ‘엘리제를 위하여’, ‘민족의 아리아’, ‘뱃노래’ 등 대표곡을 선보이며 분위기를 달궜다. 김 총장은 “잠재력과 가능성을 믿고 원대한 목표를 향하라”고 말했다.",
 "r3": "제119회 학위수여식이 지난달 25일 서울캠퍼스 인촌기념관 대강당에서 열렸다. 이번 학위수여식에서는 학부 3885명과 대학원 석사과정 2156명, 박사과정 461명을 합쳐 총 6502명이 학위를 받았다. 김동원 총장은 “사회인으로서 첫 발걸음을 내딛는 졸업생을 응원한다”며 “호연지기의 의지를 이어받아 목표를 이루길 바란다”고 했다. 승명호 교우회장은 “졸업 후에도 교우로서 자부심과 책임감을 가지길 바란다”고 축사했다. 김설지(생명대 환경생태22) 씨는 “대학에서 생활하면서 가치와 다짐을 지키는 게 어렵다는 것을 깨달았다”며 “세상에서도 매 순간의 선택과 태도로 스스로를 증명하겠다”고 답사했다. 이준민(대학원·의과학과) 씨는 “학교를 떠난 후에도 취업과 직장생활 모두 열심히 할 것”이라고 말했다.\n지난달 27일에는 2026학년도 입학식이 서울캠 화정체육관에서 열렸다. 신입생과 학부모, 교무위원 포함 5000여 명 이상이 화정체육관에 모였다. 이번 입학식에는 세종캠 학생도 다수 참석했다. 입학식 당일 세종캠 새내기새로배움터 행사 장소에서 서울캠으로 향하는 버스 교통편이 마련됐기 때문이다. 동아리와 응원단의 특별공연도 펼쳐졌다. 관악부를 시작으로 합창단, 정경대 댄스 동아리 와일드아이즈가 무대를 꾸몄다. 응원단은 ‘엘리제를 위하여’, ‘민족의 아리아’, ‘뱃노래’ 등 대표곡을 선보이며 분위기를 달궜다. 김 총장은 “잠재력과 가능성을 믿고 원대한 목표를 향하라”고 말했다.",
 "b3": "제119회 학위수여식이 지난달 25일 서울캠퍼스 인촌기념관 대강당에서 열렸다. 이번 학위수여식에서는 학부 3885명과 대학원 석사과정 2156명, 박사과정 461명을 합쳐 총 6502명이 학위를 받았다. 김동원 총장은 “사회인으로서 첫 발걸음을 내딛는 졸업생을 응원한다”며 “호연지기의 의지를 이어받아 목표를 이루길 바란다”고 했다. 승명호 교우회장은 “졸업 후에도 교우로서 자부심과 책임감을 가지길 바란다”고 축사했다. 김설지(생명대 환경생태22) 씨는 “대학에서 생활하면서 가치와 다짐을 지키는 게 어렵다는 것을 깨달았다”며 “세상에서도 매 순간의 선택과 태도로 스스로를 증명하겠다”고 답사했다. 이준민(대학원·의과학과) 씨는 “학교를 떠난 후에도 취업과 직장생활 모두 열심히 할 것”이라고 말했다.\n지난달 27일에는 2026학년도 입학식이 서울캠 화정체육관에서 열렸다. 신입생과 학부모, 교무위원 포함 5000여 명 이상이 화정체육관에 모였다. 이번 입학식에는 세종캠 학생도 다수 참석했다.",
 "two": "제119회 학위수여식이 지난달 25일 서울캠퍼스 인촌기념관 대강당에서 열렸다. 이번 학위수여식에서는 학부 3885명과 대학원 석사과정 2156명, 박사과정 461명을 합쳐 총 6502명이 학위를 받았다. 김동원 총장은 “사회인으로서 첫 발걸음을 내딛는 졸업생을 응원한다”며 “호연지기의 의지를 이어받아 목표를 이루길 바란다”고 했다. 승명호 교우회장은 “졸업 후에도 교우로서 자부심과 책임감을 가지길 바란다”고 축사했다. 김설지(생명대 환경생태22) 씨는 “대학에서 생활하면서 가치와 다짐을 지키는 게 어렵다는 것을 깨달았다”며 “세상에서도 매 순간의 선택과 태도로 스스로를 증명하겠다”고 답사했다. 이준민(대학원·의과학과) 씨는 “학교를 떠난 후에도 취업과 직장생활 모두 열심히 할 것”이라고 말했다.\n지난달 27일에는 2026학년도 입학식이 서울캠 화정체육관에서 열렸다. 신입생과 학부모, 교무위원 포함 5000여 명 이상이 화정체육관에 모였다. 이번 입학식에는 세종캠 학생도 다수 참석했다. 입학식 당일 세종캠 새내기새로배움터 행사 장소에서 서울캠으로 향하는 버스 교통편이 마련됐기 때문이다. 동아리와 응원단의 특별공연도 펼쳐졌다. 관악부를 시작으로 합창단, 정경대 댄스 동아리 와일드아이즈가 무대를 꾸몄다. 응원단은 ‘엘리제를 위하여’, ‘민족의 아리아’, ‘뱃노래’ 등 대표곡을 선보이며 분위기를 달궜다. 김 총장은 “잠재력과 가능성을 믿고 원대한 목표를 향하라”고 말했다. 신정원(이과대 지구환경26) 씨는 “목표한 학교에 입학해 가슴이 벅차다”며 “응원 오리엔테이션이 가장 기대된다”고 말했다."
};
const isSample = (t, set) => Object.values(set).includes(t);

// 예시 캡션: 레이아웃마다 캡션 칸(1줄·2줄, 폭)이 달라 그 칸을 채우는 길이로
const CAP_1 = '나의 마침표가 네 시작점이 되는 순간. 졸업생이 신입생에게 꽃다발을 건넸다.';
const CAP_SAMPLE = {
  r3: '나의 마침표가 네 시작점이 되는 순간. 사회로 첫발을 내딛는 졸업생이 설렘으로 가득 찬 신입생에게 꽃다발을 건네고 있다. 학위수여식은 지난달 25일 서울캠퍼스 인촌기념관 대강당에서, 입학식은 27일 화정체육관에서 열렸다.',
  r2: '나의 마침표가 네 시작점이 되는 순간. 사회로 첫발을 내딛는 졸업생이 설렘으로 가득 찬 신입생에게 꽃다발을 건네며 축하하고 있다.',
  b3: CAP_1, grad: CAP_1
};
CAP_SAMPLE.two = CAP_SAMPLE.r3;
const isSampleCap = t => Object.values(CAP_SAMPLE).includes(t);

/* ---------- 예시 내용 (고대신문 2035호 1면) ---------- */
const SAMPLE = {
  layout: 'r3', mast: 'n', date: '2026-03-03', no: '2035', ad: { src: '', z: 1, x: .5, y: .5 },
  nav: ['전공생 우선 수강신청 갈등', '졸업생 인터뷰', '융합학과 총체적 부실', '젊은 노숙인 증가', '재벌 셀럽화 현상', '임진모 음악평론가'],
  top: '‘값싼 한 끼’ 원해도 문 닫힌 학생식당뿐',
  top2: ['‘값싼 한 끼’ 원해도', '문 닫힌 학생식당뿐'],
  sub: ['재료·인건비 상승 부담이 원인', '가성비 장점 뚜렷한 학생식당', '학교 “임대료 동결·면제로 지원”'],
  body: BODY_SAMPLE.r3,
  by: { n: '이승은·현지민', e: 'press' }, jump: { on: true, p: '2' },
  p1: { src: '', z: 1, x: .5, y: .5, ct: '출발에게 출발이', c: CAP_SAMPLE.r3, n: '한예리·박인표', e: 'press' },
  p2: { src: '', z: 1, x: .5, y: .5, ct: '다시 만날 날까지', c: '학위수여식을 마친 졸업생들이 중앙광장에서 기념사진을 찍고 있다.', n: '고대신문', e: 'press' },
  side: {
    t: ['제119회 학위수여식', '2026년 입학식 개최'], one: '제119회 학위수여식·2026년 입학식 열려',
    sub: ['학부·대학원 6502명 학위 받아', '입학식엔 5000여 명 모여', '세종캠 신입생도 다수 참석'],
    body: SIDE_SAMPLE.r3,
    by: { n: '김민서', e: 'msnote' }, p: '2'
  }
};
const clone = o => JSON.parse(JSON.stringify(o));
let S = clone(SAMPLE);
// 예전 버전의 예시 문구 (저장된 작업에 그대로 남아 있으면 지금 예시로 바꿈)
const LEGACY = {"body": ["본교 교우회관 학생식당이 1월 31일을 끝으로 약 30년 만에 운영을 종료했다. 이용객 감소와 물가 상승에 따른 경영난이 주된 이유다. 전찬영(문과대 철학24) 씨는 “6000원이라는 저렴한 가격에 든든히 먹을 수 있어 자주 이용했다”며 “끼니를 해결하는 식당이 사라져 아쉽다”고 했다.\n교우회에 따르면 교우회관 학생식당 운영업체 (주)델리후레쉬는 이용객 수 급감과 원자재비 및 인건비 상승에 따른 경영 악화를 이유로 계약 중도 해지를 요청했다. 교우회 측은 “학생식당의 운영난을 완화하고자 5년 이상 임대료를 동결하고 업체가 요청한 식대 인상도 일부 반영해 왔다”며 “업체 측 의사에 따라 상호 합의로 계약을 해지했다”고 말했다. 학생식당이 있던 공간의 활용 방안은 미지수다. 교우회 측은 “학생 후생복지 시설로 활용할 예정”이라며 “식당 운영 재개는 아직 결정되지 않았다”고 했다.\n학생들 사이에선 운영 종료 직전 2년 새 교우회관 학생식당 음식 품질이 크게 변했다는 의견이 나오기도 했다. 본교 커뮤니티 고파스에서 운영하는 식당 리뷰 앱 sofo의 교우회관 학생식당 평점은 2023년까지 평균 4.5점대였으나 2024년 이후 2점대로 급격히 낮아졌다. 고영빈(사범대 역교23) 씨는 “어느 순간부터 교우회관 학생식당의 맛이 전과 같지 않아 식사가 만족스럽지 않은 적이 많았다”고 했다.\n현재 본교에서 운영 중인 학생식당은 산학관 식당, 안암학사 식당, 자연계 학생식당, 의과대학본관 식당, 학생회관 학생식당이다. 안암학사 식당, 자연계 학생식당, 의과대학본관 식당을 운영하는 (주)삼성웰스토리도 식자재 가격 상승과 인건비 증가로 부담을 느낀다고 밝혔다. 경영지원팀은 “학생식당은 물가 상승에도 가격 인상이 제한적이라 메뉴 품질을 유지하는 것이 어렵다”고 했다. 시기에 따라 식수 수요 변동이 크다는 점도 부담 요인이다. 삼성웰스토리 측은 “단체 급식이라 수요를 정확히 예측하기 어렵다”며 “전공의 파업, 방학 등 특수한 기간에는 이용률이 평소와 달라 안정적인 운영이 힘들었다”고 말했다.\n# 가격이 가장 큰 장점\n학생식당을 자주 찾는 학생들은 가격을 장점으로 꼽았다. 임수하(보과대 보건정책24) 씨는 “만 원도 안 되는 저렴한 가격에 든든한 한 끼를 먹을 수 있어 방문한다”고 했다. 김규민(공과대 기계25) 씨는 “학생식당은 좋은 가성비 때문에 방문하므로 가격이 인상되지 않으면 좋겠다”고 말했다.\n본교 서울캠 인근 상권은 학교와 가깝고 식당의 평균 음식 가격이 저렴한 편이지만, 학생식당을 완전히 대체할 수 없다는 의견도 나온다. 박승찬(사범대 영교25) 씨는 “상권이 잘 형성돼 있지만 모든 끼니를 해결하기에는 음식 가격이 부담스럽다”며 “음식점 대기 시간과 수업 시간표 등을 고려할 때 학생식당은 좋은 선택지”라고 말했다.\n학교 측은 학생식당 위탁 업체의 재정 부담을 줄이고자 노력한다고 밝혔다. 경영지원팀은 “안정적인 운영을 위해 근 4년간 학생식당 임대료를 인상하지 않았다”며 “학생회관 학생식당, 자연계 학생식당, 의과대학본관 식당의 전반적인 이용률은 증가하는 추세”라고 했다. 자연계 학생식당에는 2018년부터 6년간 임대료를 면제했으며 학생회관 학생식당에는 2025년부터 5년간 임대료를 면제할 예정이다."], "side": ["제119회 학위수여식이 지난달 25일 서울캠퍼스 인촌기념관 대강당에서 열렸다. 이번 학위수여식에서는 학부 3885명과 대학원 석사과정 2156명, 박사과정 461명을 합쳐 총 6502명이 학위를 받았다. 김동원 총장은 “사회인으로서 첫 발걸음을 내딛는 졸업생을 응원한다”며 “호연지기의 의지를 이어받아 목표를 이루길 바란다”고 했다.\n지난달 27일에는 2026학년도 입학식이 서울캠 화정체육관에서 열렸다. 신입생과 학부모, 교무위원 포함 5000여 명 이상이 화정체육관에 모였다. 이번 입학식에는 세종캠 학생도 다수 참석했다. 입학식 당일 세종캠 새내기새로배움터 행사 장소에서 서울캠으로 향하는 버스 교통편이 마련됐기 때문이다. 동아리와 응원단의 특별공연도 펼쳐졌다. 관악부를 시작으로 합창단, 정경대 댄스 동아리 와일드아이즈가 무대를 꾸몄다. 응원단은 ‘엘리제를 위하여’, ‘민족의 아리아’, ‘뱃노래’ 등 대표곡을 선보이며 분위기를 달궜다."], "top": ["교우회관 식당 폐점…여전한 ‘값싼 한 끼’ 수요", "문 닫은 교우회관 식당 … 여전한 ‘값싼 한 끼’ 수요"], "top2": [["문 닫은 교우회관 식당", "‘값싼 한 끼’ 수요 여전"], ["문 닫은 교우회관 식당", "여전한 ‘값싼 한 끼’ 수요"]], "cap": ["나의 마침표가 네 시작점이 되는 순간. 사회로 첫발을 내딛는 졸업생이 신입생에게 꽃다발을 건네고 있다."]};
function freshSamples(s) {
  const L = s.layout;
  if (LEGACY.body.includes(s.body) || isSample(s.body, BODY_SAMPLE)) s.body = BODY_SAMPLE[L];
  if (LEGACY.side.includes(s.side.body) || isSample(s.side.body, SIDE_SAMPLE)) s.side.body = SIDE_SAMPLE[L] || SIDE_SAMPLE.r3;
  if (LEGACY.cap.includes(s.p1.c) || isSampleCap(s.p1.c)) s.p1.c = CAP_SAMPLE[L];
  if (LEGACY.top.includes(s.top)) s.top = SAMPLE.top;
  if (LEGACY.top2.some(t => t[0] === s.top2[0] && t[1] === s.top2[1])) s.top2 = clone(SAMPLE.top2);
  return s;
}
function merge(o) {
  const r = Object.assign(clone(SAMPLE), o);
  ['p1', 'p2', 'ad', 'by', 'jump'].forEach(k => r[k] = Object.assign(clone(SAMPLE[k]), o[k] || {}));
  r.side = Object.assign(clone(SAMPLE.side), o.side || {});
  r.side.by = Object.assign(clone(SAMPLE.side.by), r.side.by || {});
  [r.by, r.side.by, r.p1, r.p2].forEach(x => { x.e = String(x.e || '').replace(/@.*$/, ''); });
  if (!Array.isArray(r.nav) || typeof r.nav[0] !== 'string') r.nav = clone(SAMPLE.nav);
  return r;
}
// 작업 내용은 이 브라우저의 IndexedDB에 사진까지 저장 (새로고침해도 유지)
const DB = (() => { let p; return () => p || (p = new Promise((res, rej) => {
  const r = indexedDB.open('mykunews', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
})); })();
async function idbSet(v) { try { const db = await DB(); db.transaction('kv', 'readwrite').objectStore('kv').put(v, 'state'); } catch (e) {} }
async function idbGet() {
  try { const db = await DB(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get('state'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); }
  catch (e) { return null; }
}
let saveT;


/* ---------- 도우미 ---------- */
const $ = s => document.querySelector(s);
const page = $('#page');
const get = (p) => p.split('.').reduce((o, k) => o == null ? o : o[k], S);
const set = (p, v) => { const ks = p.split('.'); const last = ks.pop(); const o = ks.reduce((o, k) => o[k], S); o[last] = v; };
const off = (pt, lh, asc = 0.86) => (lh - pt * PT) / 2 + asc * pt * PT;   // 줄 상자 위 → 기준선
function el(tag, cls, css, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (css) Object.assign(e.style, css);
  if (text != null) e.textContent = text;
  return e;
}
const mm = v => v + 'mm';
function put(e, x, y, w, h) { e.style.left = mm(x); e.style.top = mm(y); if (w != null) e.style.width = mm(w); if (h != null) e.style.height = mm(h); page.appendChild(e); return e; }
function rule(x0, x1, y, wpt, color, style) {
  const r = el('div', 'rule', { borderTopWidth: wpt + 'pt', borderTopColor: color || INK, borderTopStyle: style || 'solid' });
  return put(r, x0, y - wpt * PT / 2, x1 - x0);
}
function vrule(x, y0, y1, wpt, style) {
  return put(el('div', '', { position: 'absolute', borderLeft: `${wpt}pt ${style || 'solid'} ${INK}` }), x - wpt * PT / 2, y0, 0, y1 - y0);
}
function line(text, cls, x, base, pt, w, extra) {
  const lh = pt * PT * 1.3;                 // 글자 높이에 맞춘 줄 상자 (마우스가 닿는 영역 = 보이는 글자)
  const e = el('div', 'a ' + cls, Object.assign({ fontSize: pt + 'pt', lineHeight: mm(lh) }, extra || {}), text);
  put(e, x, base - off(pt, lh), w);
  e.dataset.l0 = x; e.dataset.w0 = w ?? '';
  return e;
}
// 지면에서 바로 고치는 글자
let CE = 'plaintext-only';
try { const t = document.createElement('div'); t.contentEditable = 'plaintext-only'; if (t.contentEditable !== 'plaintext-only') CE = 'true'; } catch (e) { CE = 'true'; }
function ed(e, key, fit) { e.contentEditable = CE; e.spellcheck = false; e.dataset.k = key; if (fit) e.dataset.fit = fit; return e; }
function span(cls, text, key) { const s = el('span', cls, null, text); if (key) ed(s, key); return s; }
function chev(color) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 2.5 2.3'); s.setAttribute('class', 'chev');
  s.innerHTML = `<path fill="${color}" d="M0 0h.62l.72 1.15L.62 2.3H0l.72-1.15zM1.08 0h.62l.72 1.15-.72 1.15h-.62l.72-1.15z"/>`;
  return s;
}
function svgAt(key) {
  const [vb, body] = SVG[key]; const [vx, vy, vw, vh] = vb.split(' ').map(Number);
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', vb); s.style.cssText = `position:absolute;left:${vx}mm;top:${vy}mm;width:${vw}mm;height:${vh}mm`;
  s.innerHTML = body; page.appendChild(s); return s;
}
const hit = (e, f) => { e.classList.add('hit'); if (f) e.dataset.f = f; return e; };
// 제목 등 한 줄: 기본 장평 base(탑 헤드 105%)로 쓰고, 칸보다 길면 넘치지 않을 만큼 장평을 줄인다
function fitX(e) {
  const [base, center] = (e.dataset.fit || '1').split(',');
  const w = +e.dataset.w0 * PX;
  e.style.transform = ''; e.style.left = mm(+e.dataset.l0); e.style.width = 'max-content';
  const n = e.offsetWidth || 1;
  const k = Math.min(+base, w / n);
  e.style.width = (n / PX) + 'mm';
  e.style.transformOrigin = '0 0';
  e.style.left = mm(+e.dataset.l0 + (center ? (w - n * k) / 2 / PX : 0));
  e.style.transform = `scaleX(${k})`;
  return true;
}
// 캡션: 넘치면 캡션 본문만 빨간 테두리, 넘치는 글자 수를 돌려준다
function capCheck(c) {
  const fits = () => c.scrollHeight <= c.clientHeight + 1;
  const t = c.querySelector('.cbody'); if (t) t.classList.remove('over-x');
  if (fits() || !t) return 0;
  const full = t.textContent; let lo = 0, hi = full.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; t.textContent = full.slice(0, mid); if (fits()) lo = mid; else hi = mid - 1; }
  t.textContent = full; t.classList.add('over-x');
  return full.length - lo;
}
function fmtDate(d) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? `${m[1]}년 ${+m[2]}월 ${+m[3]}일` : ''; }
const spaced = s => { const a = [...(s || '')]; return a.length === 2 ? a.join(' ') : s; };

/* ---------- 머리 ---------- */
function header(L) {
  svgAt('mastG');                                     // 졸업 제호 고정
  line(CHEER, 'ps', 231, 39.0, 10, 80, { textAlign: 'right', letterSpacing: '-0.02em', color: CRIM });
  rule(12, 311, 43.0, 0.4, CRIM);
  const ds = { letterSpacing: '-0.02em' };
  line(fmtDate(DATE), 'ps', 12, 48.1, 12, null, ds);   // 발행일·호수 고정
  line(NO + '호', 'ps', 47.2, 48.1, 12, null, ds);
  line('kunews.ac.kr', 'ps', 100, 48.1, 12, 123, Object.assign({ textAlign: 'center' }, ds));
  line('The Korea University Weekly', 'ps', 211, 48.1, 12, 100, Object.assign({ textAlign: 'right' }, ds));
  rule(12, 311, 50.1, 2, CRIM);
  if (L.head === 'grad') return;
  const edges = [12, 60.5, 111, 161.5, 212, 262.5, 311];
  NAV_S.forEach((s, i) => {
    const t = S.nav[i], p = NAV_P[i];
    const x0 = edges[i] + (i ? 2 : 0), x1 = edges[i + 1] - (i < 5 ? 2 : 0);
    line(spaced(s), 'ps', x0, 56.5, 11, x1 - x0, { letterSpacing: '-0.02em' });
    const row = el('div', 'a', { fontSize: '10pt', lineHeight: mm(10 * PT * 1.3), display: 'flex', alignItems: 'baseline', gap: '1mm' });
    const tt = span('sg', t, `nav.${i}`); Object.assign(tt.style, { flex: '1', overflow: 'hidden', letterSpacing: '-0.03em' });
    const pg = el('span', 'sg', { letterSpacing: '-0.02em' }); pg.append(chev(BLUE), p + '면');
    row.append(tt, pg); put(row, x0, 63.7 - off(10, 10 * PT * 1.3), x1 - x0);
    if (tt.scrollWidth > tt.clientWidth + 1) row.classList.add('over-x');
    if (i < 5) vrule(edges[i + 1], 53.6, 64.1, 0.7, 'dotted');
  });
  rule(12, 311, 68.1, 2, CRIM);
}

/* ---------- 사진 (광고 칸도 같은 틀) ---------- */
function picBox(key, P, d) {
  const box = put(el('div', 'ph' + (d.src ? ' has' : '')), P.x, P.y, P.w, P.h);
  box.dataset.ph = key;
  if (d.src) {
    const img = new Image(); img.src = d.src; img.alt = '';
    const place = () => {
      const nw = img.naturalWidth, nh = img.naturalHeight; if (!nw) return;
      const s = Math.max(P.w / nw, P.h / nh) * d.z, iw = nw * s, ih = nh * s;
      Object.assign(img.style, { width: mm(iw), height: mm(ih), left: mm((P.w - iw) * d.x), top: mm((P.h - ih) * d.y) });
    };
    img.onload = place; box.appendChild(img); if (img.complete) place();
  } else box.appendChild(el('div', 'empty', { whiteSpace: 'pre-line' }, key === 'ad' ? '클릭해서 광고 바꾸기' : '사진 자리\n클릭해서 불러오기'));
  return box;
}
function photo(key, P) {
  const d = S[key];
  if (P.rt) rule(P.x, P.x + P.w, P.rt, 0.3);
  picBox(key, P, d);
  const n = P.lines || 2;
  const cap = el('div', 'cap');
  // 사진기자 크레딧은 캡션 글이 끝나는 줄의 오른쪽 끝에 붙는다 (자리가 없을 때만 다음 줄)
  const cr = el('span', 'cr'); cr.append(span('ps', d.n, key + '.n'), ' 기자 ', span('', d.e, key + '.e'), '@');
  cap.append(span('kgb', d.ct, key + '.ct'), span('cbody', d.c, key + '.c'), cr);
  cap.dataset.key = key;
  put(cap, P.x, P.y + P.h + 4.5 - off(9.2, LH), P.w, LH * n);
  const ok = capCheck(cap);
  if (P.rb) rule(P.x, P.x + P.w, P.rb, 0.3);
  return ok;
}

/* ---------- 본문 흘리기 ---------- */
function paras(text) {
  return (text || '').split(/\n+/).map(s => s.trim()).filter(Boolean)
    .map(s => s.startsWith('#') ? { h: true, t: s.replace(/^#+\s*/, '') } : { t: s });
}
function flowArticle(frames, text, grid, opt) {
  const q = paras(text);
  const last = frames.length - 1;
  let used = 0, cap = 0;
  frames.forEach(([c, k0, k1], i) => {
    let kEnd = k1;
    if (i === last) {
      if (opt.jump != null) {
        const jb = grid + LH * k1;
        rule(COL[c], COL[c] + CW, jb - 3.0, 0.5, INK, 'dotted');
        const j = el('div', 'jmp'); j.append(chev(CRIM), opt.jump + '면으로 계속');
        put(j, COL[c], jb + 0.2 - off(8, LH), CW);
        kEnd--;
      }
      const by = el('div', 'by'); by.append(span('ps', opt.by.n, opt.bk + '.n'), ' 기자 ', span('', opt.by.e, opt.bk + '.e'), '@');
      put(by, COL[c], grid + LH * kEnd - off(9.2, LH), CW);
      kEnd--;
    }
    const n = kEnd - k0 + 1; if (n <= 0) return;
    cap += n;
    const f = el('div', 'flow');
    hit(put(f, COL[c], grid + LH * k0 - off(10.8, LH, 0.87), CW, n * LH), opt.f);
    const H = n * LH * PX;
    const fits = () => f.scrollHeight <= H + 1.5;
    while (q.length) {
      const p = q[0];
      const e = el(p.h ? 'h4' : 'p', p.c ? 'c' : '', null, p.t);
      f.appendChild(e);
      if (fits()) { q.shift(); continue; }
      if (p.h) { f.removeChild(e); break; }
      let lo = 0, hi = p.t.length;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; e.textContent = p.t.slice(0, mid); if (fits()) lo = mid; else hi = mid - 1; }
      while (lo > 0 && '“‘(「『[〈《'.includes(p.t[lo - 1])) lo--;          // 여는 따옴표는 줄 끝에 남기지 않음
      while (lo > 1 && lo < p.t.length && '”’)」』]〉》,.'.includes(p.t[lo])) lo--;   // 닫는 부호로 다음 단을 시작하지 않음
      if (lo === 0) { f.removeChild(e); break; }
      e.textContent = p.t.slice(0, lo); e.classList.add('split');
      q[0] = { t: p.t.slice(lo).replace(/^\s+/, ''), c: true };
      break;
    }
    const lc = f.lastElementChild;
    used += lc ? Math.round((lc.offsetTop + lc.offsetHeight) / (LH * PX)) : 0;
  });
  const rest = q.reduce((a, p) => a + p.t.length, 0);
  if (rest) page.querySelectorAll(`.flow[data-f=${opt.f}]`).forEach(f => f.classList.add('over-x'));   // 넘치면 기사 전체 단에 빨간 테두리
  return { rest, free: Math.max(0, cap - used) };
}
function subhead(x, base, key) {
  get(key).forEach((t, i) => fitX(ed(line(t || '', 'km', x, base + 7.6 * i, 12.5, CW, { letterSpacing: '-0.03em' }), `${key}.${i}`, '1')));
}
const title = (text, key, x, b, pt, w, font, minX) =>
  fitX(ed(line(text, font, x, b, pt, w, { letterSpacing: pt > 30 ? '-0.05em' : '-0.04em', textAlign: 'center' }), key, `${minX},c`));

/* ---------- 지면 그리기 ---------- */
const stat = {};
function render() {
  if (composing) { schedule(); return; }
  const L = LAY[S.layout];
  document.body.dataset.l = S.layout;
  page.textContent = '';
  header(L);
  if (L.top) title(S.top, 'top', L.top.x, L.top.b, 38.5, L.top.w, 'kg', 1.05);
  if (L.top2) L.top2.b.forEach((b, i) => title(S.top2[i], 'top2.' + i, L.top2.x, b, 38.5, L.top2.w, 'kg', 1.05));
  subhead(12, L.sub, 'sub');
  stat.p1 = photo('p1', L.p1);
  stat.p2 = L.p2 ? photo('p2', L.p2) : null;
  (L.rules || []).forEach(([a, b, y]) => rule(a, b, y, 0.3));
  stat.main = flowArticle(L.main, S.body, L.grid, { f: 'body', by: S.by, bk: 'by', jump: '3' });
  stat.side = null;
  if (L.side) {
    const sd = L.side;
    if (sd.t5) S.side.t.forEach((t, i) => title(t, 'side.t.' + i, 254.4, 82.1 + 9.6 * i, 17.5, CW, 'km', 1));
    if (sd.one) title(S.side.one, 'side.one', sd.one.x, sd.one.b, 26, sd.one.w, 'km', 1);
    if (sd.sub) subhead(sd.sub.x, sd.sub.b, 'side.sub');
    stat.side = flowArticle(sd.fr, S.side.body, L.grid, { f: 'sbody', by: S.side.by, bk: 'side.by', jump: '5' });
  }
  if (L.ad) {
    rule(12, 311, 323.5, 4.25, GREY);
    const adBox = picBox('ad', AD_BOX, S.ad.src ? S.ad : { src: AD_HOUSE, z: 1, x: .5, y: .5 });   // 자체광고가 없으면 고대신문 기본 광고
    if (!S.ad.src) adBox.classList.add('house');
  }
  showStats();
  document.querySelectorAll('textarea.auto').forEach(t => { if (t.offsetParent && t !== document.activeElement) grow(t); });
  clearTimeout(saveT); saveT = setTimeout(() => idbSet(JSON.stringify(S)), 400);   // 사진까지 브라우저에 저장 → 새로고침해도 그대로
}
function setStat(id, r) {
  const e = $('#st-' + id); if (!e) return;
  if (r == null) { e.hidden = true; return; }
  if (typeof r === 'number') { e.textContent = `${r}자 넘침`; e.className = 'stat over'; e.hidden = !r; return; }
  e.hidden = false;
  if (r.rest) { e.textContent = `${r.rest}자 넘침`; e.className = 'stat over'; }
  else { e.textContent = r.free ? `${r.free}줄 남음` : '꽉 참'; e.className = 'stat ok'; }
}
function showStats() {
  setStat('main', stat.main); setStat('side', stat.side); setStat('p1', stat.p1); setStat('p2', stat.p2);
  if (!pop.hidden) { const r = stat[popKey === 'body' ? 'main' : 'side']; const s = $('#st-' + (popKey === 'body' ? 'main' : 'side')); popSt.textContent = s.textContent; popSt.className = s.className; popSt.hidden = !r; }
}

/* ---------- 화면 맞춤 ---------- */
const wrap = $('#wrap'), desk = $('#desk');
let zoom = null;                        // null = 화면 맞춤
const fitK = () => Math.min(1, (desk.clientWidth - 48) / (323 * PX));
function fit() {
  const pw = 323 * PX, ph = 470 * PX, k = zoom ?? fitK();
  page.style.transform = `scale(${k})`; wrap.style.width = pw * k + 'px'; wrap.style.height = ph * k + 'px';
  const z = document.getElementById('z-fit'); if (z) z.textContent = zoom == null ? '맞춤' : Math.round(k * 100) + '%';
}
function setZoom(k, cx, cy) {
  const old = zoom ?? fitK(); k = Math.min(3, Math.max(0.2, k));
  const r = wrap.getBoundingClientRect();
  const px = cx == null ? null : (cx - r.left) / old, py = cy == null ? null : (cy - r.top) / old;
  zoom = k; fit();
  if (px != null) { const r2 = wrap.getBoundingClientRect(); desk.scrollLeft += r2.left + px * k - cx; desk.scrollTop += r2.top + py * k - cy; }
}
document.getElementById('z-in').onclick = () => setZoom((zoom ?? fitK()) * 1.25);
document.getElementById('z-out').onclick = () => setZoom((zoom ?? fitK()) / 1.25);
document.getElementById('z-fit').onclick = () => { zoom = null; fit(); desk.scrollTo(0, 0); };
// Ctrl/⌘ + 휠, 트랙패드 핀치 → 지면 확대·축소 / 사진 위에서 휠 → 사진 확대·축소
desk.addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) { e.preventDefault(); setZoom((zoom ?? fitK()) * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY); return; }
  const box = e.target.closest && e.target.closest('.ph.has'); if (!box) return;
  const k = box.dataset.ph; if (!S[k] || !S[k].src) return;
  e.preventDefault();
  S[k].z = Math.min(3, Math.max(1, S[k].z * Math.exp(-e.deltaY * 0.0015)));
  syncFields(); schedule(true);
}, { passive: false });
new ResizeObserver(fit).observe(desk);

/* ---------- 패널 ---------- */
const laysEl = $('#lays');
const thumbs = {
  r2: '<rect x="1" y="6" width="16" height="2.5"/><rect x="9" y="10" width="8" height="7" opacity=".45"/><rect x="18" y="6" width="3" height="16" opacity=".6"/><rect x="1" y="23" width="20" height="8" opacity=".25"/>',
  r3: '<rect x="1" y="6" width="16" height="2.5"/><rect x="5" y="10" width="12" height="7" opacity=".45"/><rect x="18" y="6" width="3" height="16" opacity=".6"/><rect x="1" y="23" width="20" height="8" opacity=".25"/>',
  b3: '<rect x="1" y="6" width="20" height="2.5"/><rect x="5" y="10" width="12" height="5" opacity=".45"/><rect x="1" y="18" width="20" height="4" opacity=".6"/><rect x="1" y="23" width="20" height="8" opacity=".25"/>',
  two: '<rect x="1" y="6" width="8" height="5"/><rect x="10" y="6" width="11" height="8" opacity=".45"/><rect x="10" y="16" width="11" height="6" opacity=".6"/><rect x="1" y="23" width="20" height="8" opacity=".25"/>',
  grad: '<rect x="1" y="4" width="20" height="10" opacity=".45"/><rect x="4" y="15.5" width="14" height="2"/><rect x="14" y="19" width="7" height="12" opacity=".45"/>'
};
ORDER.forEach(k => {
  const b = el('button'); b.type = 'button'; b.dataset.l = k;
  b.innerHTML = `<svg viewBox="0 0 22 32" fill="currentColor">${thumbs[k]}</svg>`;
  const [main, sub] = { r2: ['2단사진'], r3: ['3단사진', '(우측)'], b3: ['3단사진', '(하단)'], two: ['3단사진', '(응용)'], grad: ['5단사진'] }[k];
  b.append(el('span', null, { display: 'block' }, main)); if (sub) b.append(el('span', null, { display: 'block' }, sub));
  b.onclick = () => {
    const sideWas = S.side.body;
    S.layout = k; freshSamples(S);
    if (!SIDE_SAMPLE[k]) S.side.body = sideWas; closePop(); syncFields(); schedule(true); };
  laysEl.appendChild(b);
});
const navf = $('#navf');
NAV_S.forEach((s, i) => {
  const r = el('div', 'f'); r.append(el('span', null, null, `${s} ${NAV_P[i]}면`));
  const inp = el('input'); inp.dataset.k = `nav.${i}`; inp.setAttribute('aria-label', s + ' 기사'); r.appendChild(inp);
  navf.appendChild(r);
});
['p1', 'p2'].forEach(k => {
  $('#pf-' + k).innerHTML = `<div class="btns"><button class="btn" type="button" data-pick="${k}">사진 불러오기</button><button class="btn" type="button" data-center="${k}">가운데 맞춤</button></div>
  <div class="f"><span>확대</span><div class="rng"><input type="range" min="1" max="3" step="0.01" data-k="${k}.z" data-num="1" aria-label="확대"><output></output></div></div>
  <div class="f"><span>캡션 제목</span><input data-k="${k}.ct" aria-label="캡션 제목"></div>
  <div class="f"><span>캡션</span><textarea class="auto" rows="1" data-k="${k}.c" aria-label="캡션"></textarea></div>
  <div class="statrow"><span class="stat" id="st-${k}" hidden></span></div>
  <div class="f"><span>사진기자</span><input data-k="${k}.n" aria-label="사진기자"></div>
  <div class="f"><span>이메일</span><div class="em"><input data-k="${k}.e" aria-label="이메일 아이디"><span>@</span></div></div>`;
});
function rangeUI(i) {
  const p = (i.value - i.min) / (i.max - i.min) * 100;
  i.style.setProperty('--p', p + '%');
  const o = i.nextElementSibling; if (o) o.textContent = Math.round(i.value * 100) + '%';
}
function grow(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }   // 캡션 칸은 쓴 만큼 늘어남
function syncFields(except) {
  document.querySelectorAll('input[data-k],textarea[data-k],select[data-k]').forEach(i => {
    if (i === except) return;
    const v = get(i.dataset.k);
    if (i.type === 'checkbox') i.checked = !!v; else if (i.value !== String(v ?? '')) i.value = v ?? '';
    if (i.type === 'range') rangeUI(i);
  });
  laysEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.layout));
  document.querySelectorAll('textarea.auto').forEach(t => { if (t.offsetParent) grow(t); });
}
let timer, composing = false;
function schedule(now) { clearTimeout(timer); timer = setTimeout(render, now ? 0 : 120); }
document.addEventListener('compositionstart', () => { composing = true; });
document.addEventListener('compositionend', () => { composing = false; });

// 패널·본문 창 입력
document.addEventListener('input', e => {
  const t = e.target; const k = t.dataset && t.dataset.k; if (!k) return;
  if (t.isContentEditable) return onPageInput(t);
  set(k, t.type === 'checkbox' ? t.checked : t.dataset.num ? +t.value : t.value);
  document.querySelectorAll(`textarea[data-k="${k}"],input[data-k="${k}"]`).forEach(o => { if (o !== t) o.value = t.value; });
  if (t.type === 'range') rangeUI(t);
  if (t.classList.contains('auto')) grow(t);
  schedule(t.type === 'range');
});
document.addEventListener('change', e => { if (e.target.tagName === 'SELECT' && e.target.dataset.k) { set(e.target.dataset.k, e.target.value); schedule(true); } });

// 지면에서 바로 고치기: 입력 중에는 그 글자만 다시 맞추고, 손을 떼면 전체를 다시 그림
let dirty = false;
function onPageInput(t) {
  const k = t.dataset.k;
  let v = t.textContent.replace(/\n/g, ' ');
  if (/\.e$/.test(k)) v = v.replace(/@/g, '');
  set(k, v); dirty = true;
  syncFields();
  if (t.dataset.fit) fitX(t);
  const c = t.closest('.cap'); if (c) { const k = c.dataset.key; stat[k] = capCheck(c); setStat(k, stat[k]); }
}
page.addEventListener('keydown', e => { if (e.target.isContentEditable && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
page.addEventListener('focusout', e => { if (e.target.isContentEditable && dirty) { dirty = false; setTimeout(() => { if (!page.contains(document.activeElement) || !document.activeElement.isContentEditable) schedule(true); }, 0); } });

// 본문은 떠 있는 창에서
const pop = $('#pop'), popTa = $('#pop-ta'), popSt = $('#pop-st');
let popKey = null;
function openPop(key, x, y) {
  popKey = key === 'sbody' ? 'side.body' : 'body';
  popTa.dataset.k = popKey; popTa.value = get(popKey);
  $('#pop-t').textContent = popKey === 'body' ? '탑기사 본문' : '사이드 기사 본문';
  pop.hidden = false;
  const r = pop.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
  pop.style.left = Math.max(12, Math.min(vw - r.width - 12, x - r.width / 2)) + 'px';
  pop.style.top = Math.max(12, Math.min(vh - r.height - 12, y + 16)) + 'px';
  showStats(); popTa.focus();
}
function closePop() { pop.hidden = true; popKey = null; }
$('#pop-x').onclick = closePop;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) closePop(); });
document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.flow')) closePop(); });
page.addEventListener('click', e => {
  const f = e.target.closest('.flow'); if (f) { openPop(f.dataset.f, e.clientX, e.clientY); return; }
  if (e.target.closest('[data-f=date]')) { const d = $('[data-k=date]'); d.closest('details').open = true; d.focus(); d.showPicker && d.showPicker(); }
});

/* ---------- 사진 불러오기·끌기 ---------- */
const pick = $('#imgpick'); let pickKey = 'p1';
function openPick(k) { pickKey = k; pick.value = ''; pick.click(); }
pick.onchange = () => {
  const f = pick.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { Object.assign(S[pickKey], { src: r.result, z: 1, x: .5, y: .5 }); syncFields(); schedule(true); };
  r.readAsDataURL(f);
};
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pick]'); if (p) openPick(p.dataset.pick);
  if (e.target.closest('[data-adreset]')) { S.ad.src = ''; schedule(true); toast('고대신문 기본 광고로 되돌렸습니다'); }
  const c = e.target.closest('[data-center]'); if (c) { Object.assign(S[c.dataset.center], { x: .5, y: .5 }); schedule(true); }
});
let drag = null;
page.addEventListener('pointerdown', e => {
  const box = e.target.closest('.ph'); if (!box) return;
  const k = box.dataset.ph, P = boxOf(k);
  if (!S[k].src) { openPick(k); return; }
  const img = box.querySelector('img'); if (!img) return;
  e.preventDefault(); box.setPointerCapture(e.pointerId);
  const scale = box.getBoundingClientRect().width / (P.w * PX);
  drag = { k, P, sx: e.clientX, sy: e.clientY, x: S[k].x, y: S[k].y, iw: img.offsetWidth, ih: img.offsetHeight, scale, img };
});
page.addEventListener('pointermove', e => {
  if (!drag) return;
  const { P, iw, ih, scale } = drag;
  const ew = iw - P.w * PX, eh = ih - P.h * PX;
  const dx = (e.clientX - drag.sx) / scale, dy = (e.clientY - drag.sy) / scale;
  const d = S[drag.k];
  d.x = ew > 0 ? Math.min(1, Math.max(0, drag.x - dx / ew)) : .5;
  d.y = eh > 0 ? Math.min(1, Math.max(0, drag.y - dy / eh)) : .5;
  drag.img.style.left = mm((P.w - iw / PX) * d.x); drag.img.style.top = mm((P.h - ih / PX) * d.y);
});
const endDrag = () => { if (drag) { drag = null; schedule(true); } };
page.addEventListener('pointerup', endDrag); page.addEventListener('pointercancel', endDrag);
/* ---------- 내보내기 ---------- */
const toast = (t) => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); };
let dlp = null;
if (window.claude && window.claude.use) dlp = window.claude.use('downloads').catch(() => null);
async function save(name, blob) {
  if (!dlp && window.claude && window.claude.use) dlp = window.claude.use('downloads').catch(() => null);
  const dl = dlp ? await dlp : null;
  if (dl) {
    try { await dl.save({ filename: name, data: blob }); toast('저장했습니다'); }
    catch (err) { if (err && err.code !== 'declined') toast('이 화면에서는 저장할 수 없습니다'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const fname = ext => `고대신문_${NO}호_1면.${ext}`;
let fontCSS = null;
async function capture(clear) {
  document.activeElement && document.activeElement.blur && document.activeElement.blur();
  document.body.classList.add('exp'); document.body.classList.toggle('clear', !!clear);
  try {
    if (!fontCSS) fontCSS = await htmlToImage.getFontEmbedCSS(page);
    return await htmlToImage.toCanvas(page, { pixelRatio: 2.5, fontEmbedCSS: fontCSS, backgroundColor: clear ? undefined : '#ffffff', cacheBust: false, width: 323 * PX, height: 470 * PX, style: { transform: 'none' } });
  } finally { document.body.classList.remove('exp', 'clear'); }
}
async function busy(btn, fn) { btn.disabled = true; const t = btn.textContent; btn.textContent = '만드는 중…'; try { await fn(); } catch (e) { console.error(e); toast('내보내기에 실패했습니다'); } finally { btn.disabled = false; btn.textContent = t; } }
$('#b-png').onclick = e => busy(e.currentTarget, async () => { const c = await capture(true); const b = await new Promise(r => c.toBlob(r, 'image/png')); await save(fname('png'), b); });
$('#b-pdf').onclick = e => busy(e.currentTarget, async () => {
  const c = await capture();
  const pdf = new jspdf.jsPDF({ unit: 'mm', format: [323, 470], orientation: 'portrait' });
  pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 323, 470);
  await save(fname('pdf'), pdf.output('blob'));
});
let framed = true; try { framed = window.self !== window.top; } catch (e) {}
if (!framed) $('#b-print').hidden = false;
$('#b-print').onclick = () => window.print();
const cf = $('#confirm');
$('#b-reset').onclick = () => { cf.hidden = false; $('#c-no').focus(); };
$('#c-no').onclick = () => { cf.hidden = true; };
cf.addEventListener('click', e => { if (e.target === cf) cf.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !cf.hidden) cf.hidden = true; });
$('#c-yes').onclick = () => { cf.hidden = true; S = clone(SAMPLE); closePop(); syncFields(); schedule(true); toast('초기화했습니다'); };

/* ---------- 편집기 폭 조절 ---------- */
const appEl = document.querySelector('.app'), split = $('#split');
function setPW(w) { w = Math.round(Math.max(260, Math.min(innerWidth * 0.6, w))); appEl.style.setProperty('--pw', w + 'px'); try { localStorage.setItem('kf-pw', w); } catch (e) {} }
try { const w = +localStorage.getItem('kf-pw'); if (w) setPW(w); } catch (e) {}
split.addEventListener('pointerdown', e => {
  e.preventDefault(); split.setPointerCapture(e.pointerId); split.classList.add('on');
  const mv = ev => setPW(innerWidth - ev.clientX - split.offsetWidth / 2);
  const up = () => { split.classList.remove('on'); split.removeEventListener('pointermove', mv); split.removeEventListener('pointerup', up); };
  split.addEventListener('pointermove', mv); split.addEventListener('pointerup', up);
});
split.addEventListener('keydown', e => {
  const cur = parseFloat(getComputedStyle(appEl).getPropertyValue('--pw')) || 320;
  if (e.key === 'ArrowLeft') { setPW(cur + 16); e.preventDefault(); }
  if (e.key === 'ArrowRight') { setPW(cur - 16); e.preventDefault(); }
});

/* ---------- 시작 ---------- */
syncFields(); fit();
Promise.all(['12px CKg', '12px CKm', '12px CNm', '400 12px PR', '600 12px PR'].map(f => document.fonts.load(f, '가'))).catch(() => {}).then(() => {
  return idbGet();
}).then(saved => {
  if (saved) { try { S = merge(JSON.parse(saved)); } catch (e) {} }
  freshSamples(S);
  syncFields(); $('#loading').remove(); render();
});
document.addEventListener('toggle', e => { if (e.target.open) e.target.querySelectorAll('textarea.auto').forEach(grow); }, true);
window.__kf = { render, S: () => S, set: o => { Object.assign(S, o); syncFields(); render(); } };
}
