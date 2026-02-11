
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.scss'
import { Suspense } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import LoadingSpinner from './components/LoadingSpinner';
import Home from './pages/Home.jsx'
import GameDetail from "./pages/GameDetail.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import Navbar from './components/Navbar';




function App() {
  return (
    <BrowserRouter>
        <Navbar />
        <Suspense fallback={<LoadingSpinner />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/game/:slug" element={<GameDetail />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="*" element={<div className="p-5">페이지를 찾을 수 없습니다.</div>}/>
            </Routes>
        </Suspense>
    </BrowserRouter>
  )
}

export default App
