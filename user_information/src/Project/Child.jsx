import { Use_State } from "./Create_Context";
import { Use_Reducer } from "./Create_Context";
import { Use_Effect } from "./Create_Context";
import { useContext } from 'react';
function Child()
{
    const {use_state_values,use_state_functions} = useContext (Use_State);
    const {use_reducer_values,use_reducer_functions} = useContext (Use_Reducer);
    
    const {Name,setName,
        Age,setAge,
        Id,setId,
        Profession,setProfession,
        Mobile_Number,setMobile_Number,
        Country,setCountry,
        change_index,setChange_index} = use_state_values;

    const {Reset_State,
        input_Name,
        input_Age,
        input_Country,
        input_Id,
        input_Mobile_Number,
        input_Profession} = use_state_functions;

    const {ui} = use_reducer_values;
    
    const {dispatch,
        Case_Remove,
        Case_Add,
        Case_Update,
        Edit_User} = use_reducer_functions;

    

    return(
      <>
        <h3>This User Information Collector 👤</h3><br />
        <label>Enter Name:</label>
        <input type="text" placeholder="Name" value={Name} onChange={input_Name} /><br />
        <label>Enter ID: </label>
        <input type="Number" placeholder="Identification Number" value={Id} onChange={input_Id} /><br />
        <label>Enter Age: </label>
        <input type="Number" placeholder="Age" value={Age} onChange={input_Age} /><br />
        <label>Enter Profession: </label>
        <input type="text" placeholder="Profession" value={Profession} onChange={input_Profession} /><br />
        <label>Enter  Country: </label>
        <input type="text" placeholder="Country" value={Country} onChange={input_Country} /><br />
        <label>Enter Mobile Number: </label>
        <input type="tel" placeholder="Mobile Number" value={Mobile_Number} onChange={input_Mobile_Number} /><br />
        <button onClick={Case_Add}>Add_User</button>
        <hr />
        {
            ui.map((item,i)=>
            {
                return(
                    <div key={item.Id}>
                    <h2>This is User {item.Id} Information:</h2>
                     <br />
                     <p>Name: {item.Name}</p>
                     <p>Id: {item.Id}</p>
                     <p>Age: {item.Age}</p>
                     <p>Profession: {item.Profession}</p>
                     <p>Country: {item.Country}</p>
                     <p>Mobile Number: {item.Mobile_Number}</p>
                     <button onClick={()=>Case_Remove(item.Id)}>Remove_User</button>
                     <button onClick={()=>Edit_User(i)}>Edit_User</button>
                     <button onClick={Case_Update}>{change_index === -1 ? "Saved_User" : "Update_User"}</button>
                    </div>
                )
            })
        }
      </>
    )
}
export default Child;