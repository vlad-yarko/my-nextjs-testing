"use client"

import { useState } from "react"


export default function InputComponent() {
    const [ value, setValue ] = useState("")

    const updateValue = element => {
        setValue(element.target.value)
    }

    return (
        <div>
            <input type="text" onChange={updateValue} className="bg-amber-500 rounded-lg shadow-xl border-2 border-amber-800"/>
            <p>{value}</p>
        </div>
    )
}
