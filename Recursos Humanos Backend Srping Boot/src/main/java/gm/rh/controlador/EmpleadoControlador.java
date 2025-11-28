package gm.rh.controlador;

import gm.rh.excepcion.RecursoNoEncontradoExcepcion;
import gm.rh.modelo.Empleado;
import gm.rh.servicio.IEmpleadoServicio;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("rh-app")
//http//:localhost:8080/rh/rh=app/
@CrossOrigin(value ="http://localhost:3000" )


public class EmpleadoControlador {

    private static final Logger  logger =
            LoggerFactory.getLogger(EmpleadoControlador.class);

    @Autowired
    private  IEmpleadoServicio empleadoServicio;


    /// /http//:localhost:8080/rh/rh-app/empleados
    @GetMapping("/empleados")
    public List<Empleado> ontenerEmpleados() {
        var empleados = empleadoServicio.listarEmpleado();
        empleados.forEach((empleado -> logger.info((empleado.toString()))));
        return empleados;
    }

    @PostMapping("/empleados")
    public  Empleado agregarEmpleado(@RequestBody Empleado empleado){
        logger.info("Empleado a agregar: " + empleado);
        return  empleadoServicio.guardarEmpleado(empleado);
    }

    @GetMapping("/empleados/{id_empleado}")
    public ResponseEntity<Empleado>
            obtenerEmpleadoPorId(@PathVariable Integer id_empleado){
        Empleado empleado = empleadoServicio.buscarEmpleadoPorId(id_empleado);
        if(empleado==null)
            throw new RecursoNoEncontradoExcepcion( "No se encontro el empleado id: "+ id_empleado);
        return  ResponseEntity.ok(empleado);
    }
    // termina el get mappin de empleados




    @PutMapping("/empleados/{id}")
    public ResponseEntity<Empleado>
    actualizarEmpleado(@PathVariable Integer id,
                       @RequestBody Empleado empleadoRecibido){
        Empleado empleado = empleadoServicio.buscarEmpleadoPorId(id);
        if (empleado == null)
            throw new RecursoNoEncontradoExcepcion("El id recibido no existe: " + id);
        empleado.setNombre(empleadoRecibido.getNombre());
        empleado.setDepartamento(empleadoRecibido.getDepartamento());
        empleado.setSueldo(empleadoRecibido.getSueldo());
        empleadoServicio.guardarEmpleado(empleado);
        return ResponseEntity.ok(empleado);
    }
    //termina el putt mapping de empleados

    @DeleteMapping("/empleados/{id}")
    public ResponseEntity<Map<String, Boolean>>
    eliminarEmpleado(@PathVariable Integer id){
        Empleado empleado = empleadoServicio.buscarEmpleadoPorId(id);
        if(empleado == null)
            throw new RecursoNoEncontradoExcepcion("El id recibido no existe: " + id);
        empleadoServicio.eliminarEmpleado(empleado);
        // Json {"eliminado": "true"}
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminado", Boolean.TRUE);
        return ResponseEntity.ok(respuesta);
    }




}
