package lk.houseofcakes.supplier;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class SupplierStatusController {

    @Autowired // inject supplierstatusdao object into dao variable
    private SupplierStatusDao dao;

    @GetMapping(value = "/supplierstatus/findall" , produces = "application/json")
    public List<SupplierStatus> getAllData() {
        return dao.findAll(); }
}
