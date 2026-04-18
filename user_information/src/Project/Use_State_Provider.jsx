import { Use_State } from './Create_Context';
import { useState } from 'react';
function Use_State_Provider({children})
{
        const [Name,setName] = useState("");
        const [Age,setAge] = useState("");
        const [Profession,setProfession] = useState("");
        const [Country,setCountry] = useState("");
        const [Mobile_Number,setMobile_Number] = useState("");
        const [Id,setId] = useState("");
        const [change_index,setChange_index]=useState(-1);
       
       
        const Reset_State=()=>{
            setName("");
            setAge("");
            setProfession("");
            setCountry("");
            setMobile_Number("");
            setId("");
        }

      
        const input_Name=(e)=>
    {
        setName(e.target.value);
    }
    //Setting Input for Name...

    const input_Age=(e)=>
    {
        setAge(Number(e.target.value));
    }
    //Setting Input for Age...

    const input_Profession=(e)=>
    {
        setProfession(e.target.value);
    }
    //Setting Input for Profession...

    const input_Country=(e)=>
    {
        setCountry(e.target.value);
    }
    //Setting Input for Country...

    const input_Mobile_Number=(e)=>
    {
        setMobile_Number(e.target.value);
    }
    //Setting Input for Mobile_Number...
    const input_Id=(e)=>
    {
        setId(Number(e.target.value));
    }//Settings Input for Id...

    const use_state_values={
        Name,setName,
        Age,setAge,
        Id,setId,
        Profession,setProfession,
        Mobile_Number,setMobile_Number,
        Country,setCountry,
        change_index,setChange_index
    }
    const use_state_functions=
    {
        Reset_State,
        input_Name,
        input_Age,
        input_Country,
        input_Id,
        input_Mobile_Number,
        input_Profession
    }

    return(
       <Use_State.Provider value={{use_state_values,use_state_functions}} >
        {children}
       </Use_State.Provider>
    )
}
export default Use_State_Provider;