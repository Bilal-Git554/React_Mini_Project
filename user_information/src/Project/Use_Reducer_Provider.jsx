import { Use_Reducer } from "./Create_Context";
import { useReducer } from 'react';
import { Use_State } from './Create_Context.jsx';
import { useContext } from 'react';

export const initialValue=[];
export const ADD="ADD";
export const REMOVE="REMOVE";
export const UPDATE="UPDATE";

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

function Use_Reducer_Provider({children})
{
    const {use_state_values,use_state_functions} = useContext(Use_State);
    const [ui,dispatch] = useReducer(reducer,initialValue);
    const {Name,setName,
        Age,setAge,
        Profession,setProfession,
        Id,setId,
        Mobile_Number,
        setMobile_Number,
        change_index,setChange_index} = use_state_values;

    const {Reset_State,
        input_Name,
        input_Age,
        input_Country,
        input_Id,
        input_Mobile_Number,
        input_Profession} = use_state_functions;
    
             const Edit_User=(i)=>{ 
              let input_field=ui[i];
              use_state_values.setName(input_field.Name);
              use_state_values.setAge(input_field.Age);
              use_state_values.setProfession(input_field.Profession);
              use_state_values.setCountry(input_field.Country); 
              use_state_values.setMobile_Number(input_field.Mobile_Number);
              use_state_values.setId(input_field.Id);
              use_state_values.setChange_index(i);          
           }

    
    const Case_Add=()=>
    {
        let User={
            Name: use_state_values.Name || "Not Mentioned",
            Id: use_state_values.Id || 0,
            Age: use_state_values.Age || 0,
            Mobile_Number: use_state_values.Mobile_Number || "Not Mentioned",
            Country: use_state_values.Country || "Not Mentioned",
            Profession: use_state_values.Profession || "Not Mentioned"}
        dispatch({type:ADD,payload:User})
        use_state_functions.Reset_State();
    }

    const Case_Remove=(Id)=>
    {
        let User_Id=Id;
      dispatch({type:REMOVE,payload:User_Id})
    }

    const Case_Update=()=>
    {
        let index=use_state_values.change_index;
        let User_Data={
            Name: use_state_values.Name || "Not Mentioned",
            Id: use_state_values.Id || 0,
            Age: use_state_values.Age || 0,
            Mobile_Number: use_state_values.Mobile_Number || "Not Mentioned",
            Country: use_state_values.Country || "Not Mentioned",
            Profession: use_state_values.Profession || "Not Mentioned"}
        dispatch({type:UPDATE,payload:{index,User_Data}})
        use_state_functions.Reset_State();
        use_state_values.setChange_index(-1);
    }
    const use_reducer_values={
        ui
    }
    const use_reducer_functions=
    {
        dispatch,
        Case_Remove,
        Case_Add,
        Case_Update,
        Edit_User
    }
    return(
     <Use_Reducer.Provider value={{use_reducer_values,use_reducer_functions}}>
        {children}
     </Use_Reducer.Provider>
    )
}
export default Use_Reducer_Provider;