import { Use_Effect } from "./Create_Context";
import { useEffect } from 'react';
function Use_Effect_Provider({children})
{ 
        useEffect(()=>{
            alert("Welcome To User Information Collector 🙏")
        },[])

    return(
     <Use_Effect.Provider value={{}}>
        {children}
     </Use_Effect.Provider>
    )
}
export default Use_Effect_Provider;