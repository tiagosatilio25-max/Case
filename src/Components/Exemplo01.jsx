import { useState } from "react";

export default function Exemplo01(){

    const [dia, setDia] = useState("Segunda");

    const mensagem = (  ()=> {

        switch(dia){
            
            case "segunda":
                return "Início da semana";

             case "sexta":
                return "Sextou!!!";

            case "domingo":
                return "Dia de descanso";

            default:
                    return "Mais um dia de aprendizado";


        }
     })()

     return(

        <div>

            <h2> Exemplo 01 - Switch base</h2>
            <p>Dia atual: {dia} </p>
            <p>{mensagem}</p>


            <div style={{marginTop: "10px"} }>

                <button onClick={()=> setDia("segunda") }>Segunda</button>
                <button onClick={()=> setDia("sextou") }>Sextou</button>
                <button onClick={()=> setDia("domingo") }>Domingo</button>

            </div>
        </div>
        


     )
}