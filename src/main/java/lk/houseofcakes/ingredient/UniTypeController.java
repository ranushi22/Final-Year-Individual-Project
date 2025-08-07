package lk.houseofcakes.ingredient;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UniTypeController {

    @Autowired
    private UnitTypeDao dao;

    @GetMapping(value = "/unittype/list" , produces = "application/json")
    public List<UnitType> getAlldata(){
        return dao.findAll();
    }
}
