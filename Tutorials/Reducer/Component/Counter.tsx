import { useReducer } from "react"
import CounterReducer from "../Reducers/CounterReducer"
import Button from "./ButtonComponent";

//dispatch is a function-object used to dispatch an action
//function type i.e. signature provided to you is called callback
export default function Counter(){
    const[currentCount, couterDispatch]=useReducer<number,[string]>(CounterReducer<number,string>,0);
    return(
        <>
            <label htmlFor="counter">{currentCount}</label>
            <Button dispatch={couterDispatch} name="incrementCounter"/>
        </>
    )
}