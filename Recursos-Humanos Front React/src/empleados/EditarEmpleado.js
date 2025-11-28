import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'



export default function EditarEmpleado() {
    const urlBase="http://localhost:8080/rh-app/empleados"
    let navegacion = useNavigate();
    const {id} =useParams();





const[empleado , setEmpleado]=useState({
    nombre:"",
    departamento:"",
    sueldo:""

})


const {nombre,departamento,sueldo}=empleado
useEffect(()=>{
    cargarEmpleado();
},[])

const cargarEmpleado= async() =>{
    const resultado = await axios.get(`${urlBase}/${id}`)
    setEmpleado(resultado.data);
}

const oninputChange = (e)=>{
//spread operator ...(expandir los atributos)
setEmpleado({...empleado,[e.target.name]: e.target.value})

}

const onSubmit= async(e)=>{
    e.preventDefault();
    

    await axios.put(`${urlBase}/${id}`,empleado);

    //redirigimos ala pagina de inicio
    navegacion('/')

}




  return (
    <div className='container'>

        <div className='container text-center' style={{margin: "30px"}}>

            <h3>Editar Empleado💻</h3>

        </div>

        <form
        onSubmit={(e)=> onSubmit(e)}
        >
  <fieldset >
    <legend>Ingrese los datos de empleado a Editar</legend>
    
<div className="mb-3">
    <label 
    htmlForfor="exampleInputEmail1"
    className="form-label"
    style={{margin:"30px"}}
    >Nombre</label>

    <input
    placeholder="Ingrese nombre..." 
    type="name" 
    className="form-control" 
    id="id"
    name='nombre'
    required={true}
    value={nombre} onChange={(e)=>oninputChange(e)}/>
   
  </div>

 <div className="mb-3">
      <label for="departamento" className="form-label">Departamento</label>
      <select
      id="departamento"
      name='departamento'
      className="form-select"
      value={departamento} onChange={(e)=>oninputChange(e)}>
        <option>Sistemas</option>
        <option>Recursos Humanos</option>
        <option>Intendencia</option>
        <option>Soporte tecnico</option>
        <option>Jefe de departamento</option>
        <option>Gerente</option>
        <option>Sub Gerente</option>
        <option>Programador sr</option>
        <option>Oficina</option>
        <option>Recepcionista</option>
      </select>
    </div>

  <div className="mb-3">
    <label for="exampleInputEmail1" className="form-label">Sueldo</label>
    <input
    type="number" 
    className="form-control" 
    id="sueldo"
    name='sueldo'  
    value={sueldo} onChange={(e)=>oninputChange(e)}  />
    
  </div>


    <div className='text-center'>
        <button 
    type="submit"
    className="btn btn-warning btn-sm me-3"
    id='guardar'
    name='guardar'
    >Guardar</button>

    <a
    href='/'   
    className='btn btn-danger btn-sm'
    >
        Regresar
    </a>


    </div>
    
  </fieldset>
</form>

        
    </div>
  )
}
