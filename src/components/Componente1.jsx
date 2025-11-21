import React from 'react'
import "./Componente1.css"

const Componente1 = ({ weather }) => {

  return (
    <div className='weather-container'>
      <h2>{weather.name}</h2>
      <div className='weather-info'>
        <img src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}alt="logo" 
        />
        <p className='temperatura'>{Math.round(weather.main.temp)}ºc </p>
      </div>
      <p className='descricao'>{weather.weather[0].description}</p>
      <div className='detalhes'>
        <p>Sensação térmica: {Math.round(weather.main.feels_like)}</p>
        <p>Umidade: {Math.round(weather.main.humidity)}%</p>
        <p>Pressão: {Math.round(weather.main.pressure)}</p>
      </div>
    </div>
  )
}

export default Componente1
