package lk.houseofcakes.user;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RoleController {

    @Autowired //inject designation object into dao variable
    private RoleDao dao; //create designation dao object

    @GetMapping(value = "/role/findall" , produces = "application/json")
    public List<Role> getAllData(){
        return dao.findAll();
    }

    @GetMapping(value = "/role/listwithoutadmin" , produces = "application/json")
    public List<Role> getRolesWithoutAdmin(){
        return dao.getListWithoutAdmin();
    }
    
}
