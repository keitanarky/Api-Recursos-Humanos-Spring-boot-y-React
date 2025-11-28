package gm.rh.servicio;

import gm.rh.modelo.Empleado;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IEmpleadoServicio  {


    public List<Empleado> listarEmpleado();

    public  Empleado buscarEmpleadoPorId(Integer id_empleado);

    public  Empleado  guardarEmpleado(Empleado empleado);


    public  void eliminarEmpleado(Empleado empleado);







}
