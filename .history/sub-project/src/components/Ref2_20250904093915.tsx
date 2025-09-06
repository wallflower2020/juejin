import { useRef, useState, useEffect } from "react";

export default function Ref2 () {
    const [count, setCount] = useState(0);
    const countRef = useRef(count);

    useEffect(() => {
        countRef.current = count;
    }, [count]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(countRef.current + 1)
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div>{count}</div>
    )
}