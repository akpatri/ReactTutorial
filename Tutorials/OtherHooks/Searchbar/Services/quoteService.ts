import type { Quote } from "../types/Quote.types";

export default async function getQuotes(){
    let response:Response=await fetch("/quotes.json");
    if(!response.ok)
        throw new Error("Cant fetch data");
    let data=await response.json();
    let result:Quote[]=JSON.parse(JSON.stringify(data));
    return result; //async function return promise
}