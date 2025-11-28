package gm.rh.servicio;

import gm.rh.modelo.Empleado;
import gm.rh.repositorio.EmpleadoRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import gm.rh.servicio.IEmpleadoServicio;

import java.util.List;
import java.util.Optional;
import java.util.ArrayList;
import java.util.List;

@Service
public class EmpleadoServicio implements IEmpleadoServicio{

    @Autowired
    private  EmpleadoRepositorio empleadoRepositorio;




    @Override
    public List<Empleado> listarEmpleado() {
        List<Empleado> empleado = empleadoRepositorio.findAll();
        return empleado != null ? empleado : new ArrayList<>();
    }

    @Override
    public  Empleado buscarEmpleadoPorId(Integer id_empleado) {
        Empleado empleado =empleadoRepositorio.findById(id_empleado).orElseThrow(()
                -> new RuntimeException("Empleado no encontrado con ID: " + id_empleado));

        return empleado  ;
    }


    @Override
    public void eliminarEmpleado(Empleado empleado) {
         empleadoRepositorio.delete(empleado);
    }

    @Override
    public Empleado guardarEmpleado(Empleado empleado) {
        return  empleadoRepositorio.save(empleado);
    }
}
