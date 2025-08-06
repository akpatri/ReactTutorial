
import { BrowserRouter, Routes, Route } from "react-router";
import AComponent from "./Components/Pages/APage";
import AAComponent from "./Components/Pages/AAPage";
import ABComponent from "./Components/Pages/ABPage";
import BComponent from "./Components/Pages/BPage";
import HomePage from "./Components/Pages/Homepage";

//enable conditional rendering based on each url path variable
export default function BrowseRoute() {

    return (
        <>
            <BrowserRouter basename="/">
                <Routes>
                    <Route index element={<HomePage/>} />

                    {/* Nest under "a" */}
                    <Route path="a">
                        <Route index element={<AComponent />} />
                        <Route path="a" element={<AAComponent />} />
                        <Route path="b" element={<ABComponent />} />
                    </Route>

                    <Route path="b" element={<BComponent />} />
                </Routes>
            </BrowserRouter>

        </>
    )
}