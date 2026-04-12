import React, {useState, useEffect} from "react";
export const EffectDemo = () => {
    // State
    const [fullName, setFullName] = useState({name: 'name', familyName: 'family'});
    const [title, setTitle] = useState('Hello');
    //Effect
    useEffect(() => {
        setFullName({name:'Cuong', familyName: 'NQC'})
    }, [])
return (
    <div>
        <h1>Title: {title}</h1>
        <h3>Name: {fullName.name}</h3>
        <h3>Family Name: {fullName.familyName}</h3>
    </div>
)
}
export default EffectDemo;