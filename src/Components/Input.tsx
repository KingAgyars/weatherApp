import type { JSX } from "react"
import React from "react"



type location = {

    lat? : number
    long? : number
}

type handleSubmitProps = {

    handleSubmit : (formData:FormData)=>void
}

function Input ({handleSubmit}:handleSubmitProps) : JSX.Element {





    

    return(
        <>
        <form className="my-form" action={handleSubmit}>
            <input
            name="location"
            placeholder="Type your loaction here"
            required
            className="input"
            pattern="[A-Za-z\s]+"
            title="Only letters allowed"
            maxLength={30}
            />

            <button
            type="submit">
                Get Weather
            </button>

        </form>
            
        </>
    )
}


export default Input