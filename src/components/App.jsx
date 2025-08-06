import { useRef, useState } from "react";
import { Toaster } from "react-hot-toast";

import { fetchImages } from "../api/images";
import SearchBar from "./SearchBar";
import Loader from "./Loader";
import ImageGallery from "./ImageGallery";
import ErrorMessage from "./ErrorMessage";
import LoadMoreBtn from "./LoadMoreBtn";
import ImageModal from "./ImageModal";
import css from "./App.module.css";

const PAGE_SIZE = 10;

export default function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const fetchData = useRef({ query: "", page: 1 });

  const handleSearch = async (query) => {
    const { query: lastQuery, page } = fetchData.current;

    if (query !== lastQuery) {
      fetchData.current = { query, page: 1 };
      setImages([]);
    } else {
      fetchData.current.page += 1;
    }
    setLoading(true);
    setError(null);

    try {
      const { results, total_pages } = await fetchImages(
        query,
        page,
        PAGE_SIZE
      );
      setImages((prev) => prev.concat(results));
      setAllLoaded(page >= total_pages);
    } catch (error) {
      setError("Failed to fetch images: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    handleSearch(fetchData.current.query);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleModalClose = () => {
    setSelectedImage(null);
  };

  const hasImages = images.length > 0;
  const loadMoreBtnVisible = hasImages && !loading && !allLoaded;

  return (
    <div className={css.app}>
      <SearchBar onSearch={handleSearch} />
      {hasImages && (
        <ImageGallery images={images} onImageClick={handleImageClick} />
      )}
      {error && <ErrorMessage message={error} />}
      {loading && <Loader />}
      {loadMoreBtnVisible && <LoadMoreBtn onClick={handleLoadMore} />}
      <Toaster position="top-right" />
      <ImageModal image={selectedImage} onClose={handleModalClose} />
    </div>
  );
}
