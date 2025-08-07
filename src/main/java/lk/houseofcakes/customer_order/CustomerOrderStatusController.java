package lk.houseofcakes.customer_order;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class CustomerOrderStatusController {

    @Autowired
    private CustomerOrderStatusDao dao;

    @GetMapping(value = "/corderstatus/findall" , produces = "application/json")
    public List<CustomerOrderStatus> getAllData() {
        return dao.findAll();
    }
}
