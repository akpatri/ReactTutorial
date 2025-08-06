//useActionState: update the state(and triggger-rerendering) while submiting the form, useing a dispatcher-function

import { useActionState } from "react"
type responseType = {
    name: string,
    nameValidation: boolean,
    phone: string,
    phoneValidation: Boolean,
}
let initialState: responseType = {
    name: '',
    nameValidation: false,
    phone: '',
    phoneValidation: false

}
export default function Form() {
    async function updateState(state: Awaited<responseType>, payload: FormData) {
        let nameRegx: string = "^[a-zA-Z]{3,}$"
        let phoneRegx: string = "^[1-9][0-9]{9}$"
        let newState: responseType = {
            name: (payload.get('name') as FormDataEntryValue) as string,
            nameValidation: payload.get('name')?.toString().match(nameRegx) ? true : false,
            phone: (payload.get('phone') as FormDataEntryValue) as string,
            phoneValidation: payload.get('phone')?.toString().match(phoneRegx) ? true : false
        }
        await new Promise(resolve => setTimeout(resolve, 2000)); // simulate delay
        return newState;
    }

    //dispatch is a function-object used by component. dispatch(payload) internally call updateState function.
    const [state, formDispatch, isPending] = useActionState<responseType, FormData>(updateState, initialState)
    return (
        <>
            <form action={(formPayload) => (formDispatch(formPayload))}>
                Name: <input type="text" name="name" id="" /><br />
                Phone: <input type="tel" name="phone" id="" /> <br />
                <input type="submit" value="submit" />
            </form >
            <br />
            {isPending?<label>stil pending</label>:state.nameValidation?<label>name:{state.name}</label>:<label>Error in nameValidation</label>} <br />
            {isPending?<label>stil pending</label>:state.phoneValidation?<label>phone:{state.phone}</label>:<label>Error in phoneValidation</label>}<br/>
        </>
    )
}