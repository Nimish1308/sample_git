import React, { useState } from 'react'

const State2 = () => {
    const [car, setFeature] = useState({
        car_name: "Audi",
        car_type: "Sedan",
        car_color: "blue",
        car_series: "S",
        car_year: 2019
    })

    const changeColor = () => {
        setFeature((prev) => ({ ...prev, car_color: "Red" }))
    }
    return (
        <div>
            <h1>My car name is {car.car_name} and its type is {car.car_type} and its color is {car.car_color} and its series is {car.car_series}
                &nbsp; and its year is {car.car_year}</h1>

            <button onClick={() => changeColor()}>Change</button>
        </div>
    )
}

export default State2
