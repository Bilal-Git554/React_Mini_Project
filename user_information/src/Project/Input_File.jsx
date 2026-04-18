import { useState } from 'react';
import { useReducer } from 'react';
import { useEffect } from 'react';

const initialValue=[];
const ADD="ADD";
const REMOVE="REMOVE";
const UPDATE="UPDATE";

const reducer=(state,action)=>
{
    switch(action.type)
    {
        case ADD:
        return[...state,action.payload];
        case REMOVE:
        return(state.filter((item)=>action.payload!==item.Id));
        case UPDATE:
        return(state.map((item,i)=>i===action.payload.index ? action.payload.User_Data : item ))
        default:
        return state;
    }
}
function Input_File() 
{
    const [Name,setName] = useState("");
    const [Age,setAge] = useState("");
    const [Profession,setProfession] = useState("");
    const [Country,setCountry] = useState("");
    const [Mobile_Number,setMobile_Number] = useState("");
    const [Id,setId] = useState("");
    // const [User,setUser] = useState([]);
    const [change_index,setChange_index]=useState(-1);
    const [ui,dispatch] = useReducer(reducer,initialValue);
    useEffect(()=>{alert("Welcome To User Information Collector 🙏")},[])
    //============================================================
    // const Add_User=()=>
    //     {   const User_object={Name,Age,Profession,Country,Mobile_Number,Id};
    //         setUser(prev=>([...prev,User_object]));
    //         Reset_State();
    //     } 
    //Adding the Values from the setState as an Object and Adding it to the Array...
    
    const Reset_State=()=>
    {
            setName("");
            setAge("");
            setProfession("");
            setCountry("");
            setMobile_Number("");
            setId("");
    }
    //Setting the Input Fields Empty After Added to the Array...
    

    // const Remove_User=(Id)=>
    //     {
    //         setUser(prev=>prev.filter(item=>Id!==item.Id));
    //     }    

     const Edit_User=(i)=>
        { 
              let input_field=ui[i];
             
              setName(input_field.Name);
              setAge(input_field.Age);
              setProfession(input_field.Profession);
              setCountry(input_field.Country); 
              setMobile_Number(input_field.Mobile_Number);
              setId(input_field.Id);
              setChange_index(i);          
        }
        //Filling into the Fields...

    //  const Update_User=(change_index)=>
    //  {
    //     const User_object={Name,Age,Profession,Country,Mobile_Number,Id};
    //    if(change_index===-1)
    //    {
    //     setUser(prev=>[...prev,User_object]);
    //     Reset_State();
    //    }
    //    else{
    //     setUser(prev=>prev.map((item,i)=>
    //     i === change_index ? User_object : item));
    //        }
    //      Reset_State();
    //      setChange_index(-1);

    // }    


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

    const Case_Add=()=>
    {
        let User={
            Name: Name || "Not Mentioned",
            Id: Id || 0,
            Age: Age || 0,
            Mobile_Number: Mobile_Number || "Not Mentioned",
            Country: Country || "Not Mentioned",
            Profession: Profession || "Not Mentioned"}
        dispatch({type:ADD,payload:User})
        Reset_State();
    }

    const Case_Remove=(Id)=>
    {
        let User_Id=Id;
      dispatch({type:REMOVE,payload:User_Id})
    }

    const Case_Update=()=>
    {
        let index=change_index;
        let User_Data={
            Name: Name || "Not Mentioned",
            Id: Id || 0,
            Age: Age || 0,
            Mobile_Number: Mobile_Number || "Not Mentioned",
            Country: Country || "Not Mentioned",
            Profession: Profession || "Not Mentioned"}
        dispatch({type:UPDATE,payload:{index,User_Data}})
        Reset_State();
        setChange_index(-1);
    }
    return(
        <>
        <h2>This is User Information Collector 👤</h2>
        <label>Enter Name : </label>
        <input type="text" placeholder="Name" value={Name} onChange={input_Name}/><br/>
        <label>Enter Age: </label>
        <input type="Number" placeholder="Age" value={Age} onChange={input_Age}/><br/>
        <label>Enter Profession: </label>
        <input type="text" placeholder="Profession" value={Profession} onChange={input_Profession}/><br/>
        <label>Enter Country: </label>
        <input type="text" placeholder="Country" value={Country} onChange={input_Country}/><br/>
        <label>Enter Mobile Number: </label>
        <input type="tel" placeholder="Mobile Number" value={Mobile_Number} onChange={input_Mobile_Number}/><br/>
        <label>Enter Id: </label>
        <input type="Number" placeholder="Id" value={Id} onChange={input_Id}/><br/>
        <button onClick={Case_Add}>Add_User</button>
        <hr/>
        {
            ui.map((item,i)=>
            
            {
                return(
                        <div key={item.Id}>
                        <h2>This is User {item.Id} Information</h2>
                        <p>Name : {item.Name}</p>
                        <p>Id: {item.Id}</p>
                        <p>Age : {item.Age}</p>
                        <p>Profession : {item.Profession}</p>
                        <p>Country : {item.Country}</p>
                        <p>Mobile Number : {item.Mobile_Number}</p>
                        <button onClick={()=>Case_Remove(item.Id)}>Remove_User</button>
                        <button onClick={()=>Edit_User(i)}>Edit_User</button>
                        <button onClick={Case_Update}>{change_index === -1 ? "Saved_User" : "Update_User"}</button>
                        <hr/>
                    </div>
                )
            })
        }
        </>
    )
}
export default Input_File;