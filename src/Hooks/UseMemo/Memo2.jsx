import React, { useMemo, useState } from 'react'

const users = [
    'Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank',
    'Grace', 'Hannah', 'Isaac', 'Jack', 'Karen', 'Liam',
    'Mona', 'Nina', 'Oscar', 'Pam', 'Quinn', 'Ray',
    'Steve', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xander',
    'Yara', 'Zack'
];


const Memo2 = () => {
    const [search, setSearch] = useState('');
    const [count,setCount]=useState(0);

    //  const filterSearch = () => {
    //     console.log("Filtering.....");
    //     return users.filter((user) =>
    //         user.toLowerCase().includes(search.toLowerCase()))

    // }

    const filterSearch= useMemo(() => {
        console.log("Filtering.....");
        return users.filter((user) =>
            user.toLowerCase().includes(search.toLowerCase()))

    },[search])
    return (
        <div>
            <input type="text" value={search} placeholder='Enter user name' onChange={(e) => setSearch(e.target.value)} />

            <ul>
                {
                    filterSearch.map((user) => (
                        <li key={user}>{user}</li>
                    ))
                }
            </ul>

            <h1>Counter: {count}</h1>
            <button onClick={()=>{setCount(count+1)
                console.log("Counter Increment");
                
            }}>Count</button>
        </div>
    )
}

export default Memo2
