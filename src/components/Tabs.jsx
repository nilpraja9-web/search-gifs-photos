import React, { startTransition } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab);

  const tabs = ['Photos', 'Videos', 'Gifs', 'Saved']

  const handleClick = (tab) => {
    // Wrap tab changes in startTransition to keep the UI responsive
    startTransition(() => {
      dispatch(setActiveTab(tab));
    });
  }

  return (
    <div className='flex gap-10 p-10'>
      {tabs.map((elem, idx) => (
        <button
          key={idx}
          className={`${(activeTab === elem ? "bg-blue-600" : "bg-gray-700")} px-5 py-2 cursor-pointer active:scale-95 rounded uppercase`}
          onClick={() => handleClick(elem)}
        >
          {elem}
        </button>
      ))}
    </div>
  )
}

export default Tabs