import axios from 'axios';
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY;



export async function fetchPhotos(query, page = 1, perPage = 20) {
     const res = await axios.get('https://api.unsplash.com/search/photos',{
        headers: {Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`},
        params: { query, page: page, per_page: perPage }
     })

       return res.data;
    

}

export async function fetchVideos(query, page = 1, perPage = 10) {   
    const res = await axios.get('https://api.pexels.com/videos/search',{
        headers: {Authorization: PEXELS_API_KEY},
        params: { query, page, per_page: perPage }
     })
       return res.data;
  }
export async function fetchGifs(query, page = 1, perPage = 10) {
      const res = await axios.get('https://api.giphy.com/v1/gifs/search',{
        params: { api_key: GIPHY_API_KEY, q: query, limit: perPage, offset: (page - 1) * perPage }
     })
       return res.data;
   }