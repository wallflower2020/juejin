import { useRef, useState, useEffect } from "react";

export default function Ref2 () {
    const [count, setCount] = useState(0);
    const countRef = useRef(count);
    const [inter, setInter] = useState<any>(null);

    useEffect(() => {
        countRef.current = count;
        if(count > 10) {
            clearInterval(inter);
        }
    }, [count]);

    useEffect(() => {
        const id = setInterval(() => {
            setCount(countRef.current + 1)
        }, 1000)
        setInter(id);
        return () => clearInterval(id)
    }, [])

    return (
        <div>{count}</div>
    )
}