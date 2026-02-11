# 게임 정보 도감 (RAWG 클론)
- 추천 API: [RAWG Video Games Database API] (https://rawg.io/apidocs)
- 플랫폼별 필터링: PC, PS5, Xbox 등 카테고리별 정렬 기능.
- 스크린샷 슬라이더: 상세 페이지에서 여러 장의 스크린샷을 보여주는 라이브러리(Swiper 등) 활용.
- 무한 스크롤(Infinite Scroll): 리스트 하단에 도달했을 때 다음 페이지 데이터를 axios로 추가 호출하는 기법.

## 1. API 키 발급 및 Axios 인스턴스 설정
- axios

### 필수패키지추가
- 라우터 설치 : $ npm install react-router-dom
- SCSS : $ npm install -D sass-embedded
- API : $ npm install axios
- Bootstrap : $ npm install react-bootstrap bootstrap
- Swiper : $ npm install swiper




### 로딩 상태(State) 적용하기
- lazy
- Suspense


### framer-motion
```bash
npm install framer-motion
```

### 라우터 설정
- BrowserRouter
- Link 사용하기

### JavaScript의 비동기 처리(Asynchronous)
```javascript
const [detailRes, screenRes] = await Promise.all([
  rawg.get(`/games/${slug}`),
  rawg.get(`/games/${slug}/screenshots`)
])
```
- Promise.all : 병렬처리 순차적처리보다 빠름, 게임정보와 스크린샷 요청을 동시에 보낸다.
```bash
const [detailRes, screenRes] = ... (구조 분해 할당)
Promise.all은 결과값들을 배열 형태로 돌려줍니다.
첫 번째 결과(rawg.get(/games/${slug}))는 detailRes에 담기고,
두 번째 결과(rawg.get(.../screenshots))는 screenRes에 담깁니다.
```

### dangerouslySetInnerHTML
```bash
-  p, br 같은 HTML 태그가 섞인 문자열을 일반 텍스트가 아닌 태그로 인식시키는 속성
```


### 검색결과페이지 구현
- 검색 결과 페이지에서는 주소창에 찍힌 쿼리 스트링(?q=검색어)을 읽어와야 합니다. 이때 useSearchParams를 사용합니다.
- searchInput.trim()은 문자열 양 끝의 공백을 제거한 새로운 문자열을 반환하는 JavaScript 메서드 호출입니다.
- trim()은 **앞/뒤 공백(스페이스, 탭, 줄바꿈 등)**만 제거합니다.
- 문자열 중간의 공백은 제거하지 않습니다.
- 원본 문자열은 변경되지 않습니다(불변).
- 검색어, 폼 입력 등에서 불필요한 공백으로 인한 오류 
- 빈 값 체크 정확도 향상

#### 실시간 검색(Debounce)


### 더 보기(Load More) 버튼방식
* 누적 합치기 
  버튼을 클릭하면 새로운 데이터를 가져옵니다. 이때 기존 리스트를 지우는 것이 아니라, 기존 배열 뒤에 새 배열을 이어 붙입니다.
 ```javascript
 // 핵심 로직: 이전 값(prev)을 유지하며 새 값(newData)을 추가
setGames(prev => [...prev, ...newData]);
 ``` 
 * 상태에 따른 버튼 제어
 데이터가 로딩 중일 때는 버튼을 비활성화(disabled)하거나 문구를 "로딩 중..."으로 바꿔서 중복 클릭을 막습니다. 또한, 더 이상 가져올 데이터가 없다면(next가 null인 경우) 버튼을 화면에서 아예 없앱니다.


### 무한 스크롤링(Infinite Scrolling)
```bash
npm install react-intersection-observer
```
- 사용자가 화면 끝에 도달했음을 감지
- 즉시 다음 데이터를 가져와서 기존 리스트에 붙이는것

1. 관찰자 (Obserever) 세우기  <div ref={ref}></div>
- Intersection Observer API: 브라우저가 제공하는 이 기능은 "감시자가 현재 화면(Viewport)에 보이는가?"를 계속 체크합니다.
- inView 상태: 스크롤을 내리다가 이 투명한 div가 화면에 나타나는 순간, inView 변수는 true로 바뀝니다.

2. 데이터 이어 붙이기 (Spread Operator)
-감시자가 신호를 주면 API를 호출해 다음 페이지 데이터를 가져옵니다. 이때 가장 중요한 포인트는 기존 데이터를 버리지 않는 것입니다.
- 일반적인 상태 업데이트: setResults(newData) 는 새 데이터만 남는다
- 무한 스크롤의 업데이트: setResults(prev => [...prev, ...newData]) : 
- ...prev: "지금까지 보여주던 게임들 그대로 두고," ...newData: "그 뒤에 새로 가져온 게임 20개를 이어 붙여라!"

3. 무한 루프 방지 (Flag & Next Page)
- 아무 대책 없이 스크롤만 감지하면 API를 수백 번 호출하는 대참사가 날 수 있습니다. 그래서 안전 장치를 둡니다.
- isLoading (깃발): "지금 이미 데이터를 가져오는 중이야! 다 가져올 때까지는 스크롤 신호가 와도 무시해!"라고 막아주는 역할을 합니다.
- nextPage 확인: API 응답에 next 주소가 있을 때만 다음 호출을 합니다. 만약 null이라면 "더 이상 가져올 데이터가 없다"는 뜻이므로 감시를 중단합니다.