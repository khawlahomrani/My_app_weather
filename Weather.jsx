import React from 'react'
import '../style/Weather.css'
import '../style/Search.css'

import WeatherCard from '../components/WeatherCard'
import Search from '../components/Search';

const weatherData = [
  { city: 'Tunis', temperature: 18, icon: '/assests/some_clouds.png' },
  { city: 'Bizerte', temperature: 22, icon: '/assests/some_sun.png' },
  { city: 'Sousse', temperature: 25, icon: '/assests/some_rain.png' },
  { city: 'Gafsa', temperature: 22, icon: '/assests/some_sun.png' },
  { city: 'Jendouba', temperature: 20, icon: '/assests/some_sun.png' },
  { city: 'Mestir', temperature: 16, icon: '/assests/some_rain.png' },
  { city: 'sfax', temperature: 25, icon: '/assests/some_sun.png' },


]
function Weather() {
  return (
    <div>
       <Search onSearch={(c)=>console.log('search',c)} />

      <div className="weather-container">

        {weatherData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  )
}
export default Weather;