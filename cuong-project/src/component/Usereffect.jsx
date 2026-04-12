import { useState, useEffect } from "react";
export function Appp(){
    const [data, setData]=useState([]);
    const [title, setTitle] = useState('');
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=>response.json())
        .then(json => setData(json));
    },[]);
return(
    <div>
        {data.map((item, index)=>(
            <p key={item.id}>
                {index + 1}. {item.title}
            </p>
        ))}
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </div>
);
}
export default Appp;