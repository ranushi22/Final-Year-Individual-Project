package lk.houseofcakes.employee;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DesignationController {

    @Autowired //inject designation object into dao variable
    private DesignationDao dao; //create designation dao object

    @GetMapping(value = "/designation/findall" , produces = "application/json")
    public List<Designation> getAllData(){
        return dao.findAll();
    }
    
}
