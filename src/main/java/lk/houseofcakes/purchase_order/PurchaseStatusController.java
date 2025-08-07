package lk.houseofcakes.purchase_order;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PurchaseStatusController {

    @Autowired
    private PurchaseStatusDao dao;

    //get service mapping for get all porderstatus data
    @GetMapping(value = "/porderstatus/findall" , produces = "application/json")
    public List<PurchaseStatus> getAllData() {
        return dao.findAll();
    }
}
