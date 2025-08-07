package lk.houseofcakes.cake_item;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class CakeItemStatusController {

    @Autowired   // inject customerstatusdao object into dao variable
    private CakeItemStatusDao dao;

    @GetMapping(value = "/cakeitemstatus/findall" , produces = "application/json")
    public List<CakeItemStatus> getAllData() {
        return dao.findAll();
    }
}
