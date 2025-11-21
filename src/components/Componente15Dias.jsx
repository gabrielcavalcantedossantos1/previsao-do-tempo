import React from 'react'
import "./Componente15Dias.css"

const Componente15Dias = ({ weather5dias }) => {

  let dailyForecast = {}

  // Agrupa todos os forecasts por dia
  for (let forecast of weather5dias.list) {
    const date = new Date(forecast.dt * 1000).toLocaleDateString('pt-BR')

    if (!dailyForecast[date]) {
      dailyForecast[date] = []
    }

    dailyForecast[date].push(forecast)
  }

  // Transforma em array e pega min/max real de cada dia
  const diasProcessados = Object.entries(dailyForecast).map(([date, forecasts]) => {
    const minTemp = Math.min(...forecasts.map(f => f.main.temp_min))
    const maxTemp = Math.max(...forecasts.map(f => f.main.temp_max))

    // escolhe um forecast representativo (primeiro do dia)
    const exemplo = forecasts[0]

    return {
      dt: exemplo.dt,
      weather: exemplo.weather,
      description: exemplo.weather[0].description,
      icon: exemplo.weather[0].icon,
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      date
    }
  })

  const proximosDias = diasProcessados.slice(1, 6)

  function convertDate(forecast) {
    return new Date(forecast.dt * 1000).toLocaleDateString(
      'pt-BR',
      { weekday: 'long', day: '2-digit' }
    )
  }

  return (
    <div className="weather-container">
      <h3>Previsão Próximos 5 Dias</h3>
        <div className="weather-list">
      {proximosDias.map(forecast => (
        <div key={forecast.dt} className='weather-item'>
          <p className='forecast-day'>{convertDate(forecast)}</p>
          <img 
            src={`http://openweathermap.org/img/wn/${forecast.icon}.png`}
            alt="logo"
          />
          <p className='forecast-descrisao'>{forecast.description}</p>
          <p>
            {forecast.minTemp}ºC min / {forecast.maxTemp}ºC max
          </p>
        </div>
      ))}
      </div>
    </div>
  )
}

export default Componente15Dias
