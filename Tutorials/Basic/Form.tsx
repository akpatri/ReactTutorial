import { useState } from "react"
//what you modify without updating the state is Managed By DOM, i.e. but you cant access the value without updating the state using useState
//form type is not required by other component, so its local
type formObject={
    name:string,
    phone:string,
}
export default function Form(){
    
    const [formObj, setFormObj]=useState<formObject>({ 
        name:'',
        phone:''
    });

    function handleSubmit(e:React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        console.info(e);
    }

    function formChange(e:React.ChangeEvent<HTMLInputElement>){
        const {name, value} = e.target;
        setFormObj(prev=>({ 
            ...prev, //spread operaotr
            [name]:value, //name is treated as expression
        })); //trigger re-render of UI from this component
    }
    return(
        <form action="" onSubmit={(e)=>handleSubmit(e)}>
            Name: <input type="text" name="" id="" value={formObj.name} onChange={(event:React.ChangeEvent<HTMLInputElement>)=>formChange(event)}/>
            Phone: <input type="tel" name="" id="" value={formObj.phone} onChange={(event:React.ChangeEvent<HTMLInputElement>)=>formChange(event)}/>
        </form>
    )
}