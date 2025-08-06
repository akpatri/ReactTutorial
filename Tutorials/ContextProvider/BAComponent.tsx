import { useContext } from "react"
import { ProviderContest } from "./MainComponent"

export default function BAComponent() {
    const contextValue=useContext<number>(ProviderContest);
    console.log("BAComonet")
    return(
        <>
            I am at BAComponent, accessing the MainComponentValue:{contextValue}
        </>
    )
}