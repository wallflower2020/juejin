import { useState } from "react";

export default function Input({ onChange }: { onChange: (data: string) => void }) {
    const [value, setValue] = useState('');
    return (
        <div>
            输入内容：<input type="text"
                value={value} onChange={
                    e => {
                        setValue(e.target.value);
                        onChange(e.target.value)
                    }} />
        </div>
    );
}