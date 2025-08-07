package lk.houseofcakes.customer;

import jakarta.transaction.Transactional;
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
public class CustomerController {

    //create customerdao object
    @Autowired
    private CustomerDao dao;

    @Autowired
    private UserDao userDao;

    //create customerstatusdao object
    //@Autowired // controller ekai dao ekai link kara ganna autowired use karanawa
    ////private CustomerStatusDao customerStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    //create ui service [/customer -- return customer ui]
    @RequestMapping(value = "/customer")
    public ModelAndView customerUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewCus = new ModelAndView();
        viewCus.addObject("title", "Customer Management : HOC");
        viewCus.addObject("loggeduser", auth.getName());
        viewCus.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewCus.setViewName("customer.html");
        return viewCus;
    }

    //create get mapping for get customer all data -- [/customer/findall]
    @GetMapping(value = "/customer/findall", produces = "application/json")
    public List<Customer> findAll() {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping(value = "/customer")
    public String save(@RequestBody Customer customer) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {
            //check unique value
            //
            Customer extCustomerMobile = dao.getCustomerByMobile(customer.getMobile());
            if (extCustomerMobile != null) {
                return "Save not completed : Insert Mobile Alresdy exist...!";
            }

            customer.setAdded_datetime(LocalDateTime.now()); // set current date time

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                customer.setCode("00000001");
            } else {
                customer.setCode(nextCode);
            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            customer.setAdded_userid(loggedUser.getId());

            dao.save(customer);
            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }

    //define service mapping for delete request
//    @Transactional
//    @DeleteMapping(value = "/customer")
//    public String delete(@RequestBody Customer customer) {
//
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer");
//
//        if (!logUserPrivi.get("delete")) {
//            return "Delete is Not Completed  : You haven't Privilege";
//
//        }
//
//        try {
//            //delete
//            Customer extCus = dao.getReferenceById(customer.getId());
//            if (extCus == null) {
//                return "Delete Not Completed : Customer not exist...!";
//            }
////            extCus.setCustomerstatus_id(customerStatusDao.getReferenceById(3));
////            extCus.setDelete_datetime(LocalDateTime.now());
//
//            // user id
//            User loggedUser = userDao.getUserByUserName(auth.getName());
//            customer.setDelete_userid(loggedUser.getId());
//
//            dao.save(extCus);
//
//            return "OK";
//
//        } catch (Exception e) {
//            return "Delete Not Completed : " + e.getMessage();
//        }
//    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/customer")
    public String update(@RequestBody Customer customer) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        Customer extCustomer = dao.getReferenceById(customer.getId());
        if (extCustomer == null) {
            return "Update not complete : Customer not available...!";
        }

        Customer extCustomerMobile = dao.getCustomerByMobile(customer.getMobile());
        if (extCustomerMobile != null && extCustomerMobile.getId() != customer.getId()) {
            return "Update not completed : Mobile no already ext...!";
        }

        try {

            customer.setUpdate_datetime(LocalDateTime.now());

            //check customer status
            //if (customer.getCustomerstatus_id().getName().equals("Registered"))
            {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            customer.setUpdate_userid(loggedUser.getId());
            dao.save(customer);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}
