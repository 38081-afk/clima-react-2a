import { useState } from 'react'
import './App.css'
import { CloudSunRain } from 'lucide-react';

function App() {

  return (
    <>
      <div className="app-container">
        <div className="content-wrapper">
          <header>
            <h1>
              <CloudSunRain  color="white" size={48} />
              Consulta de Clima
            </h1>
            <p>Exemplo de consumo de API com React</p>
          </header>

          <div className="busca-box">

            <div className="busca-container">
              <input type="text" />
              <button>buscar</button>
            </div>
          </div>


        </div>
      </div>
    </>
  )
}

export default App
