import React, { useState } from 'react'
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
    const [count, setCount] = useState(0);
    const [sub, setSub] = useState(10);

    const Learning=() =>{
        //some code
            
         
    }
    return (
        <div>
            <ChildComponent Learning={Learning}/>
            <h1>Counter: {count}</h1>
            <button onClick={() => { setCount(count + 1) }}>Count</button>

            <br /><br />

            <h1>Sub: {sub}</h1>
            <button onClick={() => { setSub(sub - 1) }}>Sub</button>

        </div>
    )
}

export default ParentComponent
