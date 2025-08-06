
import { configureStore, type ConfigureStoreOptions } from "@reduxjs/toolkit"
import { sliceReducers } from "./slice";

let storeOptions:ConfigureStoreOptions={
  reducer:{
    counter:sliceReducers  //reducer has the information of current state, we extract the current State from reducer using useSelector(state:storeState=>state.reducername) 
  },
}
const store=configureStore(storeOptions)

export default store;