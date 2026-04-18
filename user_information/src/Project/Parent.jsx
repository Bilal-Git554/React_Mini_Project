import Use_Effect_Provider from './Use_Effect_Provider';
import Use_State_Provider from './Use_State_Provider';
import Use_Reducer_Provider from './Use_Reducer_Provider';
import Child from './Child.jsx';
function Parent()
{
    return(
     <Use_Effect_Provider>
     <Use_State_Provider>
     <Use_Reducer_Provider>
      <Child/>
     </Use_Reducer_Provider>
     </Use_State_Provider>
     </Use_Effect_Provider>
    )
}
export default Parent;
