package lk.houseofcakes.delivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class DeliveryStatusController {

    @Autowired   // inject deliverystatusdao object into dao variable
    private DeliveryStatusDao dao;

    @GetMapping(value = "/deliverystatus/findall" , produces = "application/json")
    public List<DeliveryStatus> getAllData(){
        return dao.findAll();
    }
}
