import Home from "./components/Home";
import MovieDetails from "./components/MovieDetails";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SearchedPage from "./components/SearchedPage";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchedPage />} />
        <Route path="/details/:movieId" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
};

export default App;
