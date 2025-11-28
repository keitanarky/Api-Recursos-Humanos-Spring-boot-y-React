import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { NumericFormat } from 'react-number-format';
import { Link } from "react-router-dom";





export default function ListadoEmpleados() {

    const urlBase = "http://localhost:8080/rh-app/empleados";

    const[empleados, setEmpleados] = useState([]);
    const[empleado, setEmpleado] = useState({});

    const setField = (field, value) => {
        setEmpleado((prev) => ({
            ...prev,
            [field]: value
        }));
    };

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        const resultado = await axios.get(urlBase);
        console.log("Resultado cargar empleados");
        console.log(resultado.data);
        setEmpleados(resultado.data);
    }


    //metodo eliminar empleado
    const eliminarEmpleado = async (id)=>{
      await axios.delete(`${urlBase}/${id}`)
    }

  return (
    <div className="container">
        <div className="container text-center" style={{margin: "30px"}}>
            <h3>Sistema de Recursos Humanos</h3>
            
        </div>

        <table className="table-striped table-hover table table-hover table-bordered align-middle corporate-table shadow">
  <thead className="table-header text-white">
    <tr>
      <th scope="col">ID</th>
      <th scope="col">Empleado</th>
      <th scope="col">Departamento</th>
      <th scope="col" className="text-end">Sueldo</th>
      <th></th>
    </tr>
  </thead>

  
  <tbody>
    {empleados.map((empleado, indice) => (
      <tr key={indice} className="corporate-row" onClick={() => setEmpleado(empleado)}>
        <th scope="row">{empleado.id_empleado}</th>
        <td>{empleado.nombre}</td>
        <td>{empleado.departamento}</td>
        <td className="text-end text-success fw-semibold">
          <NumericFormat
            value={empleado.sueldo}
            displayType={'text'}
            thousandSeparator=","
            prefix={'$'}
            decimalScale={2}
            fixedDecimalScale
          />
        </td>


        <td className='text-center'>
           <div>
            <Link to={`/editar/${empleado.id_empleado}`}
            className="btn btn-warning btn-sm me-3">Editar
            </Link>

            <button
            onClick={()=> eliminarEmpleado(empleado.id_empleado)}
            className='btn btn-danger bn-sm'
            href="/"
            
            >
              Eliminar
            </button>
           </div>
    
  

        </td>
      </tr>
    ))}
  </tbody>
</table>

<div className="container mt-4">
  <div className="d-flex align-items-center justify-content-between p-3 shadow-sm bg-light rounded-4">
    {/* Campo de texto */}
    <input
      type="text"
      className="form-control me-3"
      placeholder="Ingrese cliente a buscar..."
      style={{ maxWidth: "300px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}
    />

    {/* Botones */}
    <ul className="list-unstyled d-flex gap-2 justify-content-center my-3">

  <li>
    <Link
      to="/agregar"
      className="btn btn-success text-dark shadow-sm fw-semibold px-3"
      style={{ boxShadow: "0 3px 6px rgba(216, 114, 192, 0.3)" }}
    >
      Agregar
    </Link>
  </li>

 

  <li>
    <a
      href="/buscar"
      className="btn btn-primary shadow-sm fw-semibold px-3"
      style={{ boxShadow: "0 3px 6px rgba(0, 0, 255, 0.3)" }}
    >
      Buscar
    </a>
  </li>

  <li>
    <a
      href="/modificar"
      className="btn btn-warning shadow-sm fw-semibold px-3 text-dark"
      style={{ boxShadow: "0 3px 6px rgba(255, 193, 7, 0.3)" }}
    >
      Modificar
    </a>
  </li>

  <li>
    <a
      href="/eliminar"
      className="btn btn-danger shadow-sm fw-semibold px-3"
      style={{ boxShadow: "0 3px 6px rgba(255, 0, 0, 0.3)" }}
    >
      Eliminar
    </a>
  </li>

</ul>
  </div>
</div>




    </div>
  )
}
