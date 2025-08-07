package lk.houseofcakes.supplier;

import jakarta.transaction.Transactional;
import lk.houseofcakes.privilege.Privilege;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class SupplierController {

    //create supplier dao object
    @Autowired
    private SupplierDao dao;

    //create supplier status dao object
    @Autowired
    private SupplierStatusDao supplierStatusDao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private PrivilegeController privilegeController;

    //create ui service [/employee -- return employee ui]
    @RequestMapping(value = "/supplier")
    public ModelAndView supplierUI() {

        //get logged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewSup = new ModelAndView();
        viewSup.addObject("title", "Supplier Management : HOC");
        viewSup.addObject("loggeduser", auth.getName());
        viewSup.addObject("loggeduserrole", loggeduser.getRoles().iterator().next().getName());
        viewSup.setViewName("supplier.html");
        return viewSup;
    }

    //create get mapping for get supplier all data -- [/supplier/findall]
    @GetMapping(value = "/supplier/findall", produces = "application/json")
    public List<Supplier> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier");
        if (!logUserPrivi.get("select")) {
            return new ArrayList<>();
        }

        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    //create get mapping for get active supplier list -- [/supplier]
    @GetMapping(value = "/supplier/listbyactive" , produces = "application/json")
    public List<Supplier> getActiveSupplierlist(){
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getActiveSupplierlist();
    }

    @PostMapping(value = "/supplier")
    public String save(@RequestBody Supplier supplier) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {
            //check duplicate
            Supplier extSupplierByName = dao.getSupplierByName(supplier.getName());
            if (extSupplierByName != null) {
                return "Save Not Completed : Supplier Name Already ext...!";
            }

            Supplier extSupplierMobile = dao.getSupplierByMobile(supplier.getMobile());
            if (extSupplierMobile != null) {
                return "Save Not Completed : Insert Mobile Already ext...!";
            }

            Supplier extSupplierEmail = dao.getSupplierByEmail(supplier.getEmail());
            if (extSupplierEmail != null) {
                return "Save Not Completed : Insert Email Already ext...!";
            }

            // supplier code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                supplier.setCode("00000001");
            } else {
                supplier.setCode(nextCode);
            }

            supplier.setAdded_datetime(LocalDateTime.now()); //set current date time

            User loggedUser = userDao.getUserByUserName(auth.getName());
            supplier.setAdded_userid(loggedUser.getId());

            //supplier.setCode(null);

            dao.save(supplier);
            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }
    }

    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/supplier")
    public String delete(@RequestBody Supplier supplier) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            Supplier extSup = dao.getReferenceById(supplier.getId());
            if (extSup == null) {
                return "Delete Not Complete : Supplier not exist...!";
            }
            extSup.setSupplierstatus_id(supplierStatusDao.getReferenceById(3));
            extSup.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            supplier.setDelete_userid(loggedUser.getId());

            dao.save(extSup);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    //define mapping for update supplier [/supplier]
    @Transactional
    @PutMapping(value = "/supplier")
    public String update (@RequestBody Supplier supplier) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        Supplier extSupplier = dao.getReferenceById(supplier.getId());
        if (extSupplier == null) {
            return "Update not Complete : Supplier not available...!";
        }

        try {

            supplier.setUpdate_datetime(LocalDateTime.now());


            //check supplier status
            if (supplier.getSupplierstatus_id().getName().equals("Active")) {

            }

            dao.save(supplier);
            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}
