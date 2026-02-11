import axios from 'axios';

const rawg = axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: import.meta.env.VITE_RAWG_API_KEY,
    }
})

export default rawg;