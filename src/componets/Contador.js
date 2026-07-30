import { useState } from "react";
import "./Contador.css";
function Contador (){
    const [contador, setContador] = useState(0);
    function aumentar() { setContador(contador + 1);}
    function disminuir() {setContador(contador - 1);}
    function reiniciar() {setContador(0);}

    return(
        <section className="contador-card">
            <h1>Contador con React Hooks</h1>
            <p className="descripcion">
                Usa los botones para modificar el valor
            </p>
            <div className="numero"> 
                <div className="numero">{contador}</div>
                <button className="boton disminuir" onClick={disminuir}>Disminuir</button>
                <button className="boton reiniciar"onClick={reiniciar}>Reiniciar</button>
                <button className="boton aumentar" onClick={aumentar}>Aumentar</button>
            </div>
        </section>
    );
}
export default Contador;