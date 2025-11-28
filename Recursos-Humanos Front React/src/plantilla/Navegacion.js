import React from 'react'

export default function Navegacion() {
  return (
    <div classNameName='container'>


    <nav class="navbar navbar-expand-lg" style={{ backgroundColor: "#e3f0fd" }} data-bs-theme="light">
<div class="container-fluid">
  <a class="navbar-brand" href="#">Recursos Humanos</a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor03" aria-controls="navbarColor03" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarColor03">
    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
      <li class="nav-item">
        <a class="nav-link active" aria-current="page" href="#">Inicio</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Empleados</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Departamentos</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Nominas</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Asistencias</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Reportes</a>
      </li>
    </ul>
    <form class="d-flex" role="search">
      <input
      type="text"
      className="form-control me-3"
      placeholder="Ingrese cliente a buscar..."
      style={{ maxWidth: "300px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}
    />
    </form>
  </div>







</div>
</nav>
    </div>
  )
}
