import BrowseRoute from '../Routes';
export default function MainComponent() { //Router should be wrapped to entire hierarcy
    return(
        <>
            <BrowseRoute/> {/* conditional-rendering based on path variable: Browse should encapsulate the entire application */}
        </>
    )
}