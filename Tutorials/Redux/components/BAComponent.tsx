import type { Action, Dispatch } from "@reduxjs/toolkit"
import { useDispatch } from "react-redux"
import { increment} from "../slice"

export default function BAComponent() {
    const dispatch:Dispatch<Action<string>>=useDispatch<Dispatch<Action<string>>>()
    function handleClick(){
        dispatch(increment("payload")) //dispatch an action with payload, it will dispatch sliceName/Action(payload) 
    }
     return(
        <>
            I am component BA:{}
            <br />
            <input type="button" value="increment" onClick={handleClick}/>
            <br />
        </>
    )   

}