
import { useEffect, useState } from 'react'
import { useParams} from "react-router-dom";
import rawg from '../api/rawg';
import LoadingSpinner from '../components/LoadingSpinner';

import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/bundle';



const GameDetail = () => {

  const {slug} = useParams();
  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState(true);
  const [isLoading, setIsLoading] = useState(false)

  const fetchDetail = async () => {
    setIsLoading(true);
    try{
      const [detailRes,screenRes] = await Promise.all([
        rawg.get(`/games/${slug}`),
        rawg.get(`/games/${slug}/screenshots`)
      ]);
      setGame(detailRes.data);
      setScreenshots(screenRes.data.results);

    } catch(error) {
        console.error("데이터를 불러오는데 실패했습니다.", error)
    } finally {
        setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchDetail();
  }, [slug])

  if(isLoading) return <LoadingSpinner />
  if(!game) return <div>게임을 찾을 수 없습니다.</div>


  return (
    <div className="game-detail bg-black text-white min-vh-100">
      {/* 1. 히어로 섹션: 큰 배경 이미지와 제목 */}
      <div 
        className="hero-banner position-relative d-flex align-items-end"
        style={{ 
          height: '60vh',
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.9)), url(${game.background_image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container pb-5">
          <h1 className="display-1 fw-bold">{game.name}</h1>
          <div className="d-flex gap-2 mb-3">
            {game.genres?.map(g => (
              <span key={g.id} className="badge bg-primary">{g.name}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-5">
          {/* 2. 왼쪽: 게임 설명 및 스크린샷 */}
          <div className="col-lg-8">
            <h3 className="mb-4">About the Game</h3>
            {/* RAWG API의 description은 HTML 태그를 포함하므로 아래 속성을 사용합니다 */}
            <div 
              className="game-description text-secondary lh-lg mb-5"
              dangerouslySetInnerHTML={{ __html: game.description }} 
            />

            <h3 className="mb-4">Screenshots</h3>
            <div className="row g-3">
              {screenshots.map(screen => (
                <div key={screen.id} className="col-md-6">
                  <img src={screen.image} alt="screenshot" className="img-fluid rounded shadow-sm" />
                </div>
              ))}
            </div>
            <br /><br /><br />
            <h3 className="mb-4">Screenshots - swiper </h3> 
            <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                slidesPerView={3}
                spaceBetween={10}
            >
                {screenshots.map(screen => (
                    <SwiperSlide key={screen.id}><img src={screen.image} alt="screenshot" /></SwiperSlide>
                ))}
            </Swiper>
          </div>

          {/* 3. 오른쪽: 상세 정보 사이드바 */}
          <div className="col-lg-4">
            <div className="card bg-dark text-white border-secondary p-4 sticky-top" style={{ top: '20px' }}>
              <div className="mb-4">
                <h6 className="text-secondary">Release Date</h6>
                <p>{game.released}</p>
              </div>
              <div className="mb-4">
                <h6 className="text-secondary">Metascore</h6>
                <span className="badge bg-success fs-5">{game.metacritic}</span>
              </div>
              <div className="mb-4">
                <h6 className="text-secondary">Platforms</h6>
                <p>{game.platforms?.map(p => p.platform.name).join(', ')}</p>
              </div>
              <div className="mb-4">
                <h6 className="text-secondary">Publisher</h6>
                <p>{game.publishers?.map(p => p.name).join(', ')}</p>
              </div>
              <a href={game.website} target="_blank" rel="noreferrer" className="btn btn-outline-light">
                Official Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameDetail