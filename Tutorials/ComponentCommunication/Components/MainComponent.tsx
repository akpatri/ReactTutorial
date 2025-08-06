import { createContext, useState } from "react"
import AComponent from './AComponent';
import BComponent from "./BComponent";


export type contextType={
    val:number,
    updater:React.Dispatch<React.SetStateAction<number>>
}

export const aContext=createContext<contextType>({
    val:0,
    updater:()=>{}
}); 
export const bContext=createContext<contextType>({
    val:0,
    updater:()=>{}
});

//it is the parent of A and grand-parent of BA 
export default function MainComponent(){
    const[currentAval, setAval]=useState<number>(0); //add rendering hook for which component gonna updated
    const[currentBval, setBval]=useState<number>(0); //another factor for which this component need to be updated

    return(
        <>
        At Main Component <br />
        updated by A:{currentAval} <br />
        updated by BA:{currentBval} <br />
        <aContext.Provider value={{
            val:currentAval,
            updater:setAval
        }}>   {/*send state-updater-function-object to child*/} 
            <AComponent/>
        </aContext.Provider>
        <bContext.Provider value={{
            val:currentBval,
            updater:setBval
        }}> {/*updater-function-object used by B state*/} 
            <BComponent/>
        </bContext.Provider>
        </>
    )
}