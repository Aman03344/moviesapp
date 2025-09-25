import axios from "axios";

const API_KEY = "04c35731a5ee918f014970082a0088b1";

const fetchMovies = async () => {
  const res = await axios.get(`https://api.imdbapi.dev/titles`);
  return res?.data?.titles;
};




// fetchSingleMovies()

const fetchSingleMovie = async(id)=>{
  const res = await axios.get(`https://api.imdbapi.dev/titles/${id}`)
  return res.data
}

const findMovies = async (query) => {
  const res = await axios.get(
    `https://api.imdbapi.dev/search/titles?query=${query}`
  );
  return res.data.results;
};

const movieService = {
  fetchMovies,
  fetchSingleMovie,
  findMovies
};

export default movieService;
