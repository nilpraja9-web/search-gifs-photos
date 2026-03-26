import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ResultGrid from './components/ResultGrid'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import { setLikedItems } from './redux/features/likedSlice'

const App = () => {
  const dispatch = useDispatch();
  const likedItems = useSelector((state) => state.liked.likedItems);

  // Save liked items whenever they change (off the main interaction path)
  useEffect(() => {
    localStorage.setItem("likedItems", JSON.stringify(likedItems));
  }, [likedItems]);

  return (
    <div className='min-h-full bg-zinc-900 text-amber-50'>
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </div>
  )
}

export default App
