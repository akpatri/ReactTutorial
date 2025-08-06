//it is direct child of MainComponent, going to update MainComponent

import { useContext } from "react";
import { aContext, type contextType } from "./MainComponent";

export default function AComponent() {
    const updaterMain = useContext<contextType>(aContext)
    function handleClick() {
        updaterMain.updater(updaterMain.val + 1);
    }
    return (
        <>
            At A Component
            <input type="button" value="UpdateMain" onClick={handleClick} /> <br />
        </>
    )
}