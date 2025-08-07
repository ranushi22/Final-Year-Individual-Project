package lk.houseofcakes.privilege;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ModuleController {

    @Autowired //inject ModuleDao object into dao variable
    private ModuleDao dao; //create module dao object

    @GetMapping(value = "/module/findall" , produces = "application/json")
    public List<Module> getAllData(){
        return dao.findAll();
    }
    
    //get mapping for get module data by given role id [module/findallbyrole?roleid=1]
    @GetMapping(value = "/module/findallbyrole" , params = {"roleid"})
    public List<Module> getByRole(@RequestParam("roleid") Integer roleid) {
        return dao.getModuleByRole(roleid);
    }
}
