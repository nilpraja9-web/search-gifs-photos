import React, { useState } from 'react'

import {useDispatch} from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault()
    // Wrap search query update in startTransition to keep form responsive
    React.startTransition(() => {
      dispatch(setQuery(text))
    });
    setText('');
  }



  return (
    <div>
        <form onSubmit = {(e)=>{
            submitHandler(e)
            }} 
            className=' bg-zinc-700 flex gap-5 p-10 py-5'>

            <input 
                type = "text" 
                value={text} 
                required
                onChange={(e)=>{
                 setText(e.target.value)
                }}
                className='w-full border-2 px-4 py-2 text-xl rounded outline-none'
               
                placeholder='search anything....' 

                />
                

            <button  className='active:scale-90 border-2 px-4 py-2 text-xl rounded outline-none'>
                Search
            </button>
            
        </form>
    </div>
  )
}

export default SearchBar
