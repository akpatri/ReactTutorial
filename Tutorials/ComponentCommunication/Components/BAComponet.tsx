import { useContext } from "react"
import {  bContext, type contextType } from "./MainComponent"

//it is  grand child of MainComponent, going to update MainComponent
export default function BAComponent(){
    const updaterMain=useContext<contextType>(bContext)
    function handleClick(){
        updaterMain.updater(updaterMain.val+1);
    }
    return(
        <>
        At BA Component
        <input type="button" value="UpdateMain" onClick={handleClick}/>
        </>
    )
}