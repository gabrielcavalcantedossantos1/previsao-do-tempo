import React, { useState ,useRef} from 'react'
import axios from 'axios'
import Componente1 from './components/Componente1'
import "./App.css";
import Componente15Dias from './components/Componente15Dias';

const App = () => {
  
  const [weather,setweather] = useState()
  const [weather5dias,setweather5dias] = useState()
  const inputRef = useRef()

  async function buscarCidade () {
    const cidade = inputRef.current.value
    const chave = '24c08e607a182aaa6c5b20df41ceea15'

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&lang=pt_br&units=metric`
    const url5dias = `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=${chave}&lang=pt_br&units=metric`

    const apiInfo = await axios.get(url)
    const apiInfo5Dias = await axios.get(url5dias)
    setweather(apiInfo.data)
    setweather5dias(apiInfo5Dias.data)
 
  }

  return (
    <div className='container'>
      <h1>Previsão do tempo</h1>
      <input 
      type="text"
      placeholder='Digite o nome da cidade'
      ref={inputRef} />
      <button onClick={buscarCidade}>Buscar</button>

     {weather && <Componente1 weather={weather} />}
     {weather5dias && <Componente15Dias weather5dias={weather5dias}/>}

    </div>
  )
}

export default App