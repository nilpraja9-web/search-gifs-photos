import React from "react";
import { useEffect, useRef, useMemo} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGifs, fetchPhotos, fetchVideos } from "../api/mediaApi.js";
import {
   setLoading,
  setError,
  setResults,
  appendResults,
  setHasMore,
  setPage,
  resetResults,
} from "../redux/features/searchSlice.js";

import ResultCard from "./ResultCard.jsx";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const loaderRef = useRef(null);

  // Optimize selectors to only re-render when specific parts of the state change
  const query = useSelector((state) => state.search.query);
  const activeTab = useSelector((state) => state.search.activeTab);
  const results = useSelector((state) => state.search.results);
  const loading = useSelector((state) => state.search.loading);
  const error = useSelector((state) => state.search.error);
  const page = useSelector((state) => state.search.page);
  const hasMore = useSelector((state) => state.search.hasMore);

  const likedItems = useSelector((state) => state.liked.likedItems);
  

  
    const defaultTerms = ["nature", "cars", "space", "city", "animals", "travel"];
    const randomDefault= useMemo(()=>{
      return defaultTerms[Math.floor(Math.random() * defaultTerms.length)];
    },[]);


  const searchTerm = query.trim() || randomDefault;
  
  

   useEffect(() => {
    dispatch(resetResults());
  }, [query, activeTab, dispatch]);

  useEffect(() => {
    if (activeTab === "Saved") {
      // Use startTransition for setting results from Saved
      React.startTransition(() => {
        dispatch(setResults(likedItems));
        dispatch(setHasMore(false));
      });
      return;
    }
  }, [activeTab, likedItems, dispatch]);

  useEffect(() => {
    if (activeTab === "Saved") return;

    const getData = async () => {
      try {
        let data = [];
        dispatch(setLoading(true));

        if (activeTab === "Photos") {
          const response = await fetchPhotos(searchTerm, page);
          data = response.results.map((item) => ({
            id: item.id,
            title: item.alt_description || "Photo",
            type: "photo",
            thumbnail: item.urls.regular,
            src: item.urls.full,
            url: item.links.html,
          }));
        }

        if (activeTab === "Videos") {
          const response = await fetchVideos(searchTerm, page);
          data = response.videos.map((item) => ({
            id: item.id,
            title: item.user?.name || "Video",
            type: "video",
            thumbnail: item.image,
            src: item.video_files?.[0]?.link || "",
            url: item.url,
          }));
        }

        if (activeTab === "Gifs") {
          const response = await fetchGifs(searchTerm, page);
          data = response.data.map((item) => ({
            id: item.id,
            title: item.title || "Gif",
            type: "gif",
            thumbnail: item.images.fixed_width.url,
            src: item.images.original.url,
            url: item.url,
          }));
        }

        if (data.length === 0) {
          dispatch(setHasMore(false));
        } else {
          dispatch(setHasMore(true));
        }

        if (page === 1) {
          dispatch(setResults(data));
        } else {
          dispatch(appendResults(data));
        }
      } catch (err) {
        dispatch(setError(err.message || "Something went wrong"));
      } finally {
        dispatch(setLoading(false));
      }
    };

    getData();
  }, [searchTerm, activeTab, dispatch, page]); // Removed likedItems and hasMore from dependencies

  useEffect(() => {
    if (activeTab === "Saved") return;
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting && hasMore && !loading) {
          dispatch(setPage(page + 1));
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [dispatch, hasMore, loading, page, activeTab]);

  if (error) {
    return <h1 className="text-red-500 p-10 text-center text-2xl font-bold">Error: {error}</h1>;
  }

  // Only show full-page loading for the first page when there are no results yet
  if (loading && page === 1 && results.length === 0) {
    return (
      <div className="flex justify-center items-center h-96">
        <h1 className="text-white text-3xl font-bold animate-pulse">Loading amazing content...</h1>
      </div>
    );
  }

  return (
   
       <div className="px-10">
      <div className="flex flex-wrap gap-6">
        {results.map((item, idx) => (
          <ResultCard key={item.id} item={item} index={idx} />
        ))}
      </div>

      
    {loading && (
        <h2 className="text-center text-white py-8">Loading more...</h2>
      )}

      {!hasMore && results.length > 0 && activeTab !== "Saved" && (
        <h2 className="text-center text-gray-400 py-8">No more results</h2>
      )}

      <div ref={loaderRef} className="h-10" />
    </div>
  );
};
export default ResultGrid;