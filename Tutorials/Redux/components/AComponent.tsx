import { useSelector } from "react-redux"
export default function AComonent() {
    let num = useSelector(state => state.counter)
    return (
        <>
            I am component A:{num}
            <br />
        </>
    )
}