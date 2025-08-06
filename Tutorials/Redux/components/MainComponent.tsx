import { Provider } from "react-redux";
import AComonent from "./AComponent";
import store from "../store";
import BComponent from "./BComponent";


export default function MainComponent() {

    return(
        <>
            I am MainComponenent <br />
            <Provider store={store}>
                <AComonent/> <br />
                <BComponent/><br />
            </Provider>
        </>
    )
}