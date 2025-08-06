import { lazy, memo, Suspense, useEffect, useMemo, useState } from "react";
import type { Quote } from "../types/Quote.types";
import getQuotes from "../Services/quoteService";
const LazyList = lazy(() => import('./List')) //dont load the component to js code until not required

//useMemo
const quoteListFun =function QuoteList({ filter }: { filter: string }) {
    const [quotes, setQuotes] = useState<Quote[]>([]); ////for every modification of UI: maanage state, so that react aware about the value and prevent resetting, useState re-run the function(QuoteList) everytime quotes value change: not applicable to hooks
    const quoteValues: string[] = useMemo<string[]>(() => (quotes.map(q => q.quote)
        .filter((value: string) => (value.match("^" + filter)))), [filter]); //recompute only when the dependency(here filter) changes i.e does not effected by state change
    useEffect(() => { //run after browser paints, without blocking the browser
        async function getQuoteData() {
            let quotes: Quote[] = await getQuotes();
            setQuotes(quotes);
        }
        getQuoteData();

    }, []); //empty dependency arry: run only once after initial render
    return (
        <>
            {
                filter.match('[a-z]{2,}') &&
                <Suspense fallback='we got the list data, we are on rendering'>
                    <LazyList arr={quoteValues} />
                </Suspense>
            }



        </>
    )

}
export default memo<{filter:string}>(quoteListFun); //parent cant re-render it providing same prop
