
import { BrowserRouter, Routes,Route } from "react-router-dom";
import ListadoEmpleados from "./empleados/ListadoEmpleados";
import Navegacion from "./plantilla/Navegacion";
import AgregarEmpleado from "./empleados/AgregarEmpleado";
import EditarEmpleado from "./empleados/EditarEmpleado";




function App() {
  return (

    <div className="container">
      <BrowserRouter>
      <Navegacion/>
      <Routes>
        <Route extact path ='/' element={<ListadoEmpleados/>} />
        <Route extact path ='/Agregar' element={<AgregarEmpleado/>} />
        <Route extact path ='/editar/:id' element={<EditarEmpleado/>} />
       </Routes>
            </BrowserRouter>
    </div>
    
  );
}

export default App;
