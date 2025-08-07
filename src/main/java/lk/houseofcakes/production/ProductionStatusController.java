package lk.houseofcakes.production;

import lk.houseofcakes.purchase_order.PurchaseStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ProductionStatusController {

    @Autowired
    ProductionStatusDao dao;

    //get service mapping for get all porderstatus data
    @GetMapping(value = "/productionstatus/findall" , produces = "application/json")
    public List<ProductionStatus> getAllData() {
        return dao.findAll();
    }
}
