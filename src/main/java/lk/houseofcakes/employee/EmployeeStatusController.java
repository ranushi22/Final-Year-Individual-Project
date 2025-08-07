package lk.houseofcakes.employee;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class EmployeeStatusController {
    
    @Autowired   // inject employeestatusdao object into dao variable
    private EmployeeStatusDao dao;

    @GetMapping(value = "/employeestatus/findall" , produces = "application/json")
    public List<EmployeeStatus> getAllData(){
        return dao.findAll();
    }
}
