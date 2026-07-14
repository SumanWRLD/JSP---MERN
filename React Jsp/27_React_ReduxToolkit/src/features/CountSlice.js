import { createSlice } from "@reduxjs/toolkit";

let counterSlice = createSlice({
    name:'Counter',
    initialState:{count:0},
    reducers:{
        increment:(state)=>({count:state.count+1}),
        decrement:(state)=>({count:state.count-1}),
        reset:(state)=>({count:0})
    }
})

export let{increment,decrement,reset} = counterSlice.actions
export default counterSlice.reducer