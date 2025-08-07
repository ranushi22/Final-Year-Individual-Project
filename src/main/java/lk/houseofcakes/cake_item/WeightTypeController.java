package lk.houseofcakes.cake_item;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class WeightTypeController {

    @Autowired   // inject customerstatusdao object into dao variable
    private WeightTypeDao dao;

    @GetMapping(value = "/weighttype/findall" , produces = "application/json")
    public List<WeightType> getAllData() {
        return dao.findAll();
    }
}
