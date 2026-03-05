
import Input from "./Input"
import React from "react"

function AppLayout () {

const [newWeather, setNewWeather] = React.useState<any>()
const [loading, setLoading] = React.useState<boolean>(false)
const [errMessage , setErrMessage] = React.useState('')
 



    const handlesubmit = (formData:any) =>{
    
    const inputName : string = formData.get('location')
      
        
        async function getWeatherSummary (){
        
            try {
             setErrMessage('')   
            setLoading(true)
           const info = await fetch (`http://api.weatherstack.com/current?access_key={}&query=${inputName}`) 
           const response = await info.json()
            setNewWeather(response)

            if (response.success === false) {

                setErrMessage('could not find location. Try again')
                setNewWeather(null)
                return

            }

        
        }catch (error) {

          setErrMessage('Could not find your Location. Please try again')
          setNewWeather(null)

          
          

        }finally {
            setLoading(false)
        }


    }
        getWeatherSummary()
}

// console.log(errMessage)
// console.log(newWeather)

    return (
        <>

       <div className="weather-div">

           <Input
           handleSubmit = {handlesubmit}
           
           />
    
    {errMessage && <div className="errorMessage"><h1>Ooops! could not find your location. 
        Please Try again.
        </h1></div>}

    
      {loading ?( <><div className="loading"><div className="spinner"></div></div></>) :
        
     newWeather && (
        <>
        <div className="city-name">
            <h1>{newWeather.location.name}</h1>,
            
            <h1>{newWeather.location.country}</h1>
        </div>
        <div className="img-display" >
         <div className="myTemp">
        <h1>{newWeather.current.temperature}°C</h1>
        </div>
        <h2>{newWeather.current.weather_descriptions[0]}</h2>
        </div>
        <div className="feels-like">
            <h4>Feels like {newWeather.current.feelslike}</h4>
        </div>
        <div className="other-things">
            <span>Humidity {newWeather.current.humidity}</span>
            <span>Wind speed {newWeather.current.wind_speed}</span>
            <span>Pressure {newWeather.current.pressure}</span>
            <span>UV-Index {newWeather.current.uv_index}</span>
            <span>Wind direction "{newWeather.current.wind_dir}"</span>
        </div>
        <div className="day-styles">
            <span>sunrise {newWeather.current.astro.sunrise}</span>
            <span>sunset {newWeather.current.astro.sunset}</span>
            <span>moonrise {newWeather.current.astro.moonrise}</span>
            <span>moonset {newWeather.current.astro.moonset}</span>
            <span>moon phase "{newWeather.current.astro.moon_phase}"</span>
        </div>
        </>
        )}
          
        </div>   


        </>
    )
}

export default AppLayout