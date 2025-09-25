import React, { useEffect, useRef, useState } from 'react'

const Effect1 = () => {
    // const [color, setColor] = useState("red")
    const refElement = useRef("");

    // const changeColor = () => {
    //     setColor("orange")
    // }

    const [count, setCount] = useState(10);

    useEffect(() => {
        // let element = document.getElementById("color");

        // setTimeout(() => {
        //     if (element) {
        //         element.innerText = "yellow"
        //     }
        // }, 3000)

        setTimeout(() => {
            let ref = refElement.current
            if (ref) {
                ref.innerText = "yellow"
            }
        }, 3000)
    }, [])
    return (
        <div>
            <h1>Color is: <span ref={refElement}>red</span></h1>
            {/* <button onClick={() => changeColor()}>Change</button> */}

            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Count</button>
        </div>
    )
}

export default Effect1
