import {createSlice, type CreateSliceOptions} from "@reduxjs/toolkit";

/*
It takes
1. initial state value
2. one or more case reducers
It Generates
1. action functions used by useDispatch to update the state
2. a reducer function with initail state that handle state-update for different action function.
*/
let sliceOptions:CreateSliceOptions<number>={
    name:'mySlice',
    initialState:10,
    reducers:{ //slice reducers
        //action to reducer mapping done here
        increment:(state,action)=>(state+1), //case-reducer(increment is the case(Actions), function(state,action)=>state is the reducer )
        decrement:(state,action)=>(state-1),
    },
    reducerPath:"myReducer", //used when compbining multiple reducers
    
    
    
    
}
const slice=createSlice(sliceOptions);
export const sliceReducers=slice.reducer
export const {increment}=slice.actions
