
export default function CounterReducer<S,D>(currState:S, arg:D):S{
    if(typeof arg==='string' && typeof currState==='number'){
        switch(arg){
            case "incrementCounter":
                //currState=currState+1 as S; ... you should not update  this
                console.log(currState+1)
                return currState+1 as S; //return new state instead
                
            case "decrement":
                return  currState-1 as S;
                 
        }
    }
    return currState;
}


