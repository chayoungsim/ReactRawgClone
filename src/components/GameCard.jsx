import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const GameCard = ({game,index}) => {

    const getScoreColor = (score) => {
        if(score >= 75) return "bg-success"
        if(score >= 50) return "bg-warning text-dark"
        return "bg-danger"
    }

  return (
    <motion.div 
        className="col"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
    >
        <Link to={`/game/${game.slug}`}
            className="card h-100 bg-dark text-white border-0 shadow-sm transition-hover">
            {/* 게임 배경 이미지 */}

            {game.background_image ? (
                <img src={game.background_image} 
            className="card-img-top" 
            alt={game.name}
            style={{ height: '200px', objectFit: 'cover' }}
            />) : (<div className="no-image-placeholder bg-secondary h-100 d-flex align-items-center justify-content-center">
                <span className="fw-bold">{game.name}</span>
                </div>)}       
        
            <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-2">
                {/* 메타크리틱 점수 */}
                <span className={`badge ${getScoreColor(game.metacritic)}`}>
                {game.metacritic || 'N/A'}
                </span>
                <small className="text-secondary">{game.released}</small>
            </div>
            
            <h5 className="card-title text-truncate">{game.name}</h5>
            
            {/* 플랫폼 정보 (간략하게 이름만) */}
            <p className="card-text small text-secondary">
                {game.parent_platforms?.map(p => p.platform.name).join(', ')}
            </p>
            </div>
        </Link>
    </motion.div>
  )
}

export default GameCard