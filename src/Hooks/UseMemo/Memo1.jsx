import React, { useMemo, useState } from 'react'

const Memo1 = () => {
    const [add, setAdd] = useState(0);
    const [sub, setSub] = useState(10)

   const multiply=useMemo( function multiply() {
        console.log("Multiply Function Call");
        return add * 10;

    },[add])
    return (
        <div>
            <h1>Multiply Result:  {multiply}</h1>
            <h1>Addition:{add}</h1>
            <button onClick={() => { setAdd(add + 1) }}>Add</button>

            <br />
            <br />

            <h1>Sub: {sub}</h1>
            <button onClick={() => { setSub(sub - 1) }}>Sub</button>
        </div>
    )
}

export default Memo1
