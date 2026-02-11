import { useEffect, useState } from 'react'
import GenreList from '../components/GenreList'
import GameCard from '../components/GameCard'
import rawg from '../api/rawg'
import LoadingSpinner from '../components/LoadingSpinner'

const Home = () => {
  const [games, setGames] = useState([])
  const [nextPage, setNextPage] = useState(null); // 다음 페이지 URL 저장
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [isLoading, setIsLoading] = useState(false)



  const fetchGames = async (url = "/games") => {
    setIsLoading(true)
    try {
        const res = await rawg.get(url,{
            params: url === "/games" ? { page_size: 20 ,genres: selectedGenre?.id, ordering: "-metacritic"} : {},  
        })
   
        const newData = res.data.results;

        // 이 시점에서 콘솔을 찍어보세요!
        console.log("새로 가져온 데이터 개수:", newData.length);

        setGames(prev => {
            //1. 기존 데이터와 새데이터를 합친뒤
            const combined = [...prev, ...newData]
            //2. id 중복 제거
            const uniqueGames = combined.filter((game, index, self) =>
                index === self.findIndex((g) => g.id === game.id)
            );
            return uniqueGames;
        })

        setNextPage(res.data.next);

    } catch(error) {
        console.error("데이터를 불러오는데 실패했습니다.", error)
    } finally {
        setIsLoading(false)
    }    
  }

  useEffect(() => {
    setGames([]) // 장르 변경 시 기존 목록 초기화
    setNextPage(null); // 다음 페이지 정보 비우기
    fetchGames()
  }, [selectedGenre])


  return (
    <div className="container-fluid bg-black text-white">
        <div className="row">
            <div className="col-lg-2 d-none d-lg-block">
                <GenreList 
                    onSelectGenre={(genre) => setSelectedGenre(genre)} 
                    selectedGenre={selectedGenre} 
                />
            </div>
            <div className="col-lg-10 p-4">            
                <h2 className="mb-4">{selectedGenre ? `${selectedGenre.name} Games` : "Popular Games"}</h2>
                {/* {isLoading ? (<div className="isLoading"><LoadingSpinner /></div>) : (
                    <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4">
                        {games.map(game => <GameCard key={game.id} game={game} />)}
                    </div>
                )} */}
                <div className="position-relative">
                    {isLoading && (
                        <div className="position-absolute w-100 h-100 d-flex justify-content-center pt-5" 
                            style={{ background: 'rgba(0,0,0,0.5)', zIndex: 10 }}>
                                <div className="spinner-border text-primary"></div>
                        </div>  
                    )}
                    <div className={`row row-cols-4 ${isLoading ? 'opacity-50' : ''}`}>
                        {games.map(game => <GameCard key={game.id} game={game} />)}
                    </div>
                </div>
            </div>
        </div>  
        {
            nextPage && (
                <div className="text-center py-5">
                    <button 
                        className="btn btn-primary btn-lg" 
                        onClick={() => fetchGames(nextPage)} 
                        disabled={isLoading}
                    >
                        {isLoading ? "Loading..." : "Load More"}
                    </button>
                </div>
            )
        }      
    </div>
  )
}

export default Home