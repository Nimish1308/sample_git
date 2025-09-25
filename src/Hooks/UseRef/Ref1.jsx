import React, { useEffect, useRef, useState } from 'react'

const Ref1 = () => {
    // const [input,setInput]=useState("");
    const refElement = useRef("");

    const changeText = (e) => {
        refElement.current = e.target.value;
        console.log(e.target.value);

    }

    useEffect(() => {
        console.log(`Component Rendering....`);

    }, [])
    return (
        <div>
            <form action="" style={{ border: '2px solid black', padding: '20px', margin: '40px' }}>
                <label htmlFor="">Enter Text:</label>
                <input type="text"  onChange={changeText} />
            </form>
        </div>
    )
}

export default Ref1
