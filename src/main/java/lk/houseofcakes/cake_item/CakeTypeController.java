package lk.houseofcakes.cake_item;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class CakeTypeController {

    @Autowired   // inject customerstatusdao object into dao variable
    private CakeTypeDao dao;

    @GetMapping(value = "/caketype/findall" , produces = "application/json")
    public List<CakeType> getAllData() {
        return dao.findAll();
    }

    @PostMapping(value = "/caketype")
    public String saveCakeType(@RequestBody CakeType cakeType) {

        try {
            dao.save(cakeType);
            return "OK";

        } catch (Exception e) {
            return "Save not completed : " + e.getMessage();
        }
    }
}
