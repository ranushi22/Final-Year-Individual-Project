package lk.houseofcakes.employee;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EmployeeDao extends JpaRepository<Employee , Integer>{
    //

    // Define query for get next employee number
    // can use concat also... "SELECT concat('E' , lpad())"
    // left padding add karanwa add 1, 00000001, value eka 0
    @Query(value = "SELECT lpad(max(e.empno) +1, 8, 0) as empno FROM houseofcakes.employee as e;" , nativeQuery = true)
    public String getNextEmpNo();

    //define query for get employee by given nic
    @Query(value = "SELECT e FROM Employee e WHERE e.nic=:nic")
    public Employee getEmployeeByNic(@Param("nic") String nic);//prameter ekak vidiyata introduce karapu nisa @param use karanawa

    //define query for get employee by given email
    @Query(value = "SELECT e FROM Employee e WHERE e.email=:email")
    public Employee getEmployeeByEmail(@Param ("email") String email);

    //define query for get employee by given mobile no
    @Query(value = "SELECT e FROM Employee e WHERE e.mobile=?1")
    public Employee getEmployeeByMobile(String mobile);

    //define query for get Employee List Without User Account
    @Query(value = "SELECT e FROM Employee e WHERE e.id not in (SELECT u.employee_id.id FROM User u)")
    public List<Employee> getEmployeeListWithoutUserAccount();

    //define query for get Employee List Without User Account
    @Query(value = "SELECT * FROM houseofcakes.employee where designation_id=5" , nativeQuery = true)
    public List<Employee> getDriverList();
    
}
