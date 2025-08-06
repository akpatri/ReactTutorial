type actionProp={
    name:string,
    dispatch:React.ActionDispatch<[string]>,
}
export default function Button({name,dispatch}:actionProp){
    function handleClick(){
        dispatch(name)
    }
    return(
        <>
            <input type="button" value={name} onClick={handleClick}/>
        </>
    )
}