import React, {useState, useEffect} from 'react';
function Clickme(){
    const [count, setCount] = useState(0);
    useEffect(()=>{
        document.title=`you click ${count} time`;
        }, [count]);
    return(
        <div className="clickme">
            <p>you click {count} times</p>
            <button onClick={()=>setCount(count+1)}>click me</button>
        </div>
    )
}
export default Clickme;