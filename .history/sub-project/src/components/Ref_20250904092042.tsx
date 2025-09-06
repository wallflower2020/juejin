import { use, useEffect, useRef, useState } from "react";

export default function Ref () {
    const [count, setCount] = useState(0);
    const countRef = useRef(count);

    useEffect(() => {
        countRef.current = count;
    }, [count]);

    return (
        <div>
            <button onClick={() => setCount(c => c + 1)}>+</button>
            <button onClick={() => setCount(c => c - 1)}>-</button>
            <p>count: {count}</p>
            <p>countRef.current: {countRef.current}</p>
        </div>
    );
}