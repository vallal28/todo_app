import { useState } from 'react';

function InputComponent({ type, value, placeholder }) {
    const [value, setValue] = useState(value);
    return (
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
            style={{ "padding": 20px 10px }}
        />
    )
}

export default InputComponent;