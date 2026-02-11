import axios from 'axios';

const rawg = axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: "1d4d82fb8c6e4d648fc04bb26370e55f",
    }
})

export default rawg;