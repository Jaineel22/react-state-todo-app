import { useState } from "react";

export default function Counter(){

    let [count, setCount] = useState(0);
    
    let incCount = () => {
        setCount(count + 1);
        console.log(count);
    };

    // here I am rendering the count value 
    return(
        <div>
            <h3>Count = {count}</h3> 
            <button onClick={incCount}>Increase count</button>
        </div>
    );

}