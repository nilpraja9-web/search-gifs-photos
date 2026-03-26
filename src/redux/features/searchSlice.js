import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name:'search',
    initialState:{
        query:'',
        activeTab:'Photos',
        results:[],
        page:1,
        loading:false,
        hasMore:true,
        error:null
    },
    reducers:{
        setQuery:(state, action)=>{
            state.query = action.payload;
        },
        setActiveTab:(state, action)=>{
            state.activeTab = action.payload;
        },
       
        setLoading:(state,action)=>{
            state.loading = action.payload;
        },
         setError:(state, action)=>{
            state.error = action.payload;
            state.loading = false;
        },
        setResults: (state, action) => {
            state.results = action.payload;
            state.loading = false;
            state.error = null;
        },

        appendResults: (state, action) => {
            state.results.push(...action.payload);
            state.loading = false;
            state.error = null;
        },  
        setPage: (state, action) => {
            state.page = action.payload;
        },
        
         setHasMore: (state, action) => {
             state.hasMore = action.payload;
        },
       
        resetResults: (state)=> {
            state.results=[];
            state.page = 1;
            state.hasMore = true;
            state.error = null;
            

        },
    }
})

export const {setQuery, setActiveTab, setResults, appendResults,setLoading, setPage, setError, resetResults,setHasMore} = searchSlice.actions;

export default searchSlice.reducer;