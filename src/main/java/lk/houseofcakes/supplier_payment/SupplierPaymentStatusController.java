package lk.houseofcakes.supplier_payment;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class SupplierPaymentStatusController {

    @Autowired // inject supplierpaymentstatusdao object into dao variable
    private SupplierPaymentStatusDao dao;

    @GetMapping(value = "/spaymentstatus/findall" , produces = "application/json")
    public List<SupplierPaymentStatus> getAllData() {
        return dao.findAll(); }
}
