import { useState } from "react";

export default function Calculadora(){

    const [num1, setNum1]= useState("");
    const [num2, setNum2]= useState ("");

    const [operador, setOperador]= useState ("+");
    const[resultado , SetResultado] = useState(null);

    const calcular = () =>{
        const n1 = parseFloat(num1)
        const n2 = parseFloat(num2)

        let res;

        switch(operador){

            case "+":
                res = n1 + n2;
            break

            case "/":
                res = n2 !== 0 ? n1/n2 : 'Erro : Divisão por zero'
            break

        }
        SetResultado(res)
    }

        return(
            <div>
                <input 
                type="number"
                value={null}
                onChange={(e) => setNum1 (e.target.value)}

                 />

                <select>
                    <option value={"+"}>+</option>
                </select>

                <input 
                type="number"
                value={null}
                onChange={(e) => setNum2 (e.target.value)}

                 />
                <button onClick={calcular}>
                Calcular
                </button>

                {  resultado !== null && <p> Resultado : {resultado }</p>}
            </div>
    )
}