import { useState, useEffect } from "react";

function App() {
  const [segundos, setSegundos] = useState(0);
  const [enMarcha, setEnMarcha] = useState(false);

  useEffect(() => {
    let intervalo;

    if (enMarcha) {
      intervalo = setInterval(() => {
        setSegundos((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalo);
  }, [enMarcha]);

  return (
    <div>
      <h2>Han pasado {segundos} segundos</h2>

      <button onClick={() => setEnMarcha(true)}>
        Empezar
      </button>

      <button onClick={() => setEnMarcha(false)}>
        Parar
      </button>

      <button
        onClick={() => {
          setSegundos(0);
          setEnMarcha(false);
        }}
      >
        Reiniciar
      </button>
    </div>
  );
}

export default App;