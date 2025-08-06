import { createContext, useState } from "react"
import AComonent from "./AComponent";
import BComponent from "./BComponent";

export const ProviderContest=createContext<number>(0); //naming convention should be "componetContext"
export default function MainComponent() {
    const[currentState, setCurrentState]=useState<number>(0);
    console.log("MainComponent")
    
    function handleStateClick(){  //only change the state value
        setCurrentState(currentState+1)
    }
    return(
        <>
            <ProviderContest.Provider value={currentState}>
                <AComonent/>
                <BComponent/>
            </ProviderContest.Provider>
            <input type="button" value="stateUpdate" onClick={handleStateClick} />
        </>
    )
}
