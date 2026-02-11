import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'; // 1. Hook 임포트
import axios from 'axios'; // 전체 URL 호출을 위해 직접 임포트
import rawg from '../api/rawg'
import LoadingSpinner from '../components/LoadingSpinner'
import GameCard from '../components/GameCard'



const SearchPage = () => {

  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // 2. 관찰자(Observer) 설정
  // ref: 감시할 대상, inView: 대상이 화면에 보이면 true
  const { ref, inView } = useInView({ threshold: 0.5 });

  const fetchSearch = async (url) =>{
    if (!url || isLoading) return; // 주소가 없거나 로딩 중이면 중단
    setIsLoading(true);
    try {
        const res = await (url.includes('http') 
        ? axios.get(url) 
        : rawg.get(url, { params: { search: query, page_size: 20 } }));

        const newData = res.data.results;

        setResults(prev => {
            const combined = [...prev, ...newData];
            return combined.filter((game, index, self) =>
                index === self.findIndex((g) => g.id === game.id)
            );
        });
        setNextPage(res.data.next);
    } catch(error) {
        console.error("데이터를 불러오는데 실패했습니다.", error)
    } finally {
        setIsLoading(false);
    }
  }   

 // 3. 검색어가 바뀌면 리스트 초기화 후 첫 페이지 호출
  useEffect(() => {
    setResults([]);
    setNextPage(null);
    if (query) fetchSearch("/games");
  },[query])

// 4. 스크롤이 바닥에 닿으면(inView가 true가 되면) 다음 페이지 호출
  useEffect(() => {
    if (inView && nextPage && !isLoading) {
      fetchSearch(nextPage);
    }
  }, [inView, nextPage, isLoading]);

  // 첫 진입 시 데이터가 하나도 없을 때만 전체 화면 로딩 표시
  if (isLoading && results.length === 0) return <LoadingSpinner />;

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-white">Results for "{query}"</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4">
        {results.map(game => <GameCard key={game.id} game={game} />)}
      </div>

      {/* 감시용 타겟 요소 */}
      <div ref={ref} className="d-flex justify-content-center py-5">
        {isLoading && <LoadingSpinner />}
        {!nextPage && results.length > 0 && (
          <p className="text-secondary fw-bold">No more games to show.</p>
        )}
        {/* 결과가 아예 없을 때의 예외 처리 */}
        {!isLoading && results.length === 0 && (
           <div className="text-center py-5 text-secondary">
             검색 결과가 없습니다.
           </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage