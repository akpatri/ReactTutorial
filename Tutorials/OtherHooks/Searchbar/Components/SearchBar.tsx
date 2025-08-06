import { useDeferredValue, useState, Suspense, lazy } from 'react'; //Load immediately to memeory, i.e. in java script 
const LazyQuoteList = lazy(() => import('./QuoteList')); //load into js, when it is used for first time

/*
useDeferedValue():
There is 2 re-render: immediate re-render, background differed re-render
As soon as React finishes the original re-render, React will immediately start working on the background re-render with the new deferred value. 
The background re-render is interruptible: if there’s another update to the value, React will restart the background re-render from scratch.
*/
export default function SearchBar(){
    const[currentInput, setCurrentInput]=useState<string>('');
    // console.log("stateValue:",currentInput)
    let value:string=useDeferredValue<string>(currentInput,''); //wait a bit before changing the value, if there is no update with with that value for a while it return that value and trigger differed-re-render after a immediate re-render
    // console.log("differedStateValue:",value,"\n")
    // console.log("finished......")
    function handleClick(e:React.ChangeEvent<HTMLInputElement>){
        setCurrentInput(e.target.value)
    }
    return (
        <>
            <input type="text" name="" id="" placeholder='What' value={currentInput} onChange={(e)=>handleClick(e)}/> <br />
            <Suspense fallback={<label>we got the list, on rendering it</label>}> {/* display fallback message if the component return pending promise */}
                {currentInput!='' && <LazyQuoteList filter={value}/>}  {/* lazy component return pending promise until resolved i.e. imported*/}
            </Suspense> 
            
            
        </>
    )
}