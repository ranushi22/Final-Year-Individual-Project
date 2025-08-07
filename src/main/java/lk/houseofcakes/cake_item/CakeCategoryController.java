package lk.houseofcakes.cake_item;

import lk.houseofcakes.privilege.PrivilegeController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;

@RestController
public class CakeCategoryController {

    @Autowired   // inject customerstatusdao object into dao variable
    private CakeCategoryDao dao;

    @GetMapping(value = "/cakecategory/findall" , produces = "application/json")
    public List<CakeCategory> getAllData() {
        return dao.findAll();
    }

    @PostMapping(value = "/cakecategory")
    public String saveCategory(@RequestBody CakeCategory cakeCategory) {

        try {
            dao.save(cakeCategory);
            return "OK";

        } catch (Exception e) {
            return "Save not completed : " + e.getMessage();
        }
    }
}
