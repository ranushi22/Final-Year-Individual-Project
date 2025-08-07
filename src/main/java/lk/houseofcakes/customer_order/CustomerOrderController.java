package lk.houseofcakes.customer_order;

import jakarta.transaction.Transactional;
import lk.houseofcakes.customer.Customer;
import lk.houseofcakes.employee.Employee;
import lk.houseofcakes.ingredient.Ingredient;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.purchase_order.PurchaseOrderHasIngredient;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

@RestController
public class CustomerOrderController {

    //create customerorderdao object
    @Autowired
    private CustomerOrderDao dao;

    @Autowired
    private UserDao userDao;

    //create customerorderstatusdao object
    @Autowired
    private CustomerOrderStatusDao customerOrderStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    //craete ui service
    @RequestMapping(value = "/corder")
    public ModelAndView corderUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewCusO = new ModelAndView();
        viewCusO.addObject("title", "Customer Order Management : HOC");
        viewCusO.addObject("loggeduser", auth.getName());
        viewCusO.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewCusO.setViewName("customerorder.html");
        return viewCusO;
    }

    //create get mapping for get order list without payment
    @GetMapping(value = "/corder/listwithoutpayment" , produces = "application/json")
    public List<CustomerOrder> getCorderlistWithoutCpayment(){
        return dao.getCorderlistWithoutCpayment();
    }

    //create get mapping for get employee list without user account
//    @GetMapping(value = "/corder/listwithoutdelivery" , produces = "application/json")
//    public List<CustomerOrder> getCorderlistWithoutDelivery(){
//        return dao.getCorderlistWithoutDelivery();
//    }

    //create get mapping for get employee list without user account
    @GetMapping(value = "/corder/listdeliveryrequired" , produces = "application/json")
    public List<CustomerOrder> getCorderlistDeliveryRequired(){
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getCorderlistDeliveryRequired();
    }

    @GetMapping(value = "/corder/listpending" , produces = "application/json")
    public List<CustomerOrder> getCorderlistPending(){
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getCorderlistPending();
    }
    @GetMapping(value = "/corder/listprepared" , produces = "application/json")
    public List<CustomerOrder> getCorderlistPrepared(){

        return dao.getCorderlistPrepared();
    }

    @GetMapping(value = "/corder/listconfirmed" , produces = "application/json")
    public List<CustomerOrder> getCorderlistConfimed(){

        return dao.getCorderlistConfimed();
    }


    //create get mapping for get customer order all data -- [/corder/findall]
    @GetMapping(value = "/corder/findall", produces = "application/json")
    public List<CustomerOrder> findAll() {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    //create get mapping for get customer order all data -- [/corder/findall]
    @GetMapping(value = "/corder/findallpending", produces = "application/json")
    public List<CustomerOrder> getCorderPending() {
        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getCorderPending();
    }


//    @GetMapping(value = "/corder/listbystatusnew", produces = "application/json")
//    public List<CustomerOrder> getCorderNewlist() {
//        // login user authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        //get privilege object using getPrivilegeByUserModule function
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");
//        if (!logUserPrivi.get("select")){
//            return new ArrayList<>();
//        }
//        return dao.getCorderNewlist();
//    }

    @PostMapping(value = "/corder")
    public String save(@RequestBody CustomerOrder customerOrder) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {

            customerOrder.setAdded_datetime(LocalDateTime.now()); // set current date time

            //user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            customerOrder.setAdded_userid(loggedUser.getId());

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                customerOrder.setCode("00000001");
            } else {
                customerOrder.setCode(nextCode);
            }

            for (CustomerOrderHasCakeItem cohi : customerOrder.getCustomerOrderHasCakeItemList()) {
                cohi.setCustomer_order_id(customerOrder);
            }
            customerOrder.setBalance_amount(BigDecimal.ZERO);
            dao.save(customerOrder);
            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }

    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/corder")
    public String delete(@RequestBody CustomerOrder customerOrder) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Order");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            CustomerOrder extCusO = dao.getReferenceById(customerOrder.getId());
            if (extCusO == null) {
                return "Delete Not Completed : Customer Order not exist...!";
            }
            extCusO.setCustomerorderstatus_id(customerOrderStatusDao.getReferenceById(4));
            extCusO.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            customerOrder.setDelete_userid(loggedUser.getId());

            for (CustomerOrderHasCakeItem cohi : extCusO.getCustomerOrderHasCakeItemList()) {
                cohi.setCustomer_order_id(extCusO);
            }

            dao.save(extCusO);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/corder")
    public String update(@RequestBody CustomerOrder customerOrder) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Cake Item");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        CustomerOrder extCusO = dao.getReferenceById(customerOrder.getId());
        if (extCusO == null) {
            return "Update not complete : Customer Order not available...!";
        }

        try {

            customerOrder.setUpdate_datetime(LocalDateTime.now());


            //check customer status
            if (
                    customerOrder.getCustomerorderstatus_id().getName().equals("Completed")||
                    customerOrder.getCustomerorderstatus_id().getName().equals("Confirmed")||
                    customerOrder.getCustomerorderstatus_id().getName().equals("Prepared")||
                    customerOrder.getCustomerorderstatus_id().getName().equals("Processing")||
                    customerOrder.getCustomerorderstatus_id().getName().equals("Pending")) {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            customerOrder.setUpdate_userid(loggedUser.getId());

            for (CustomerOrderHasCakeItem cohi : customerOrder.getCustomerOrderHasCakeItemList()) {
                cohi.setCustomer_order_id(customerOrder);
            }

            dao.save(customerOrder);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }

    @GetMapping(value = "/corder/allcount" ,produces = "application/json")
    public CustomerOrder getTotalOrderCount(){
        return dao.getAllOrdersCount();
    }

    @GetMapping(value = "/corder/pending" ,produces = "application/json")
    public CustomerOrder getPendingOrdersCount(){
        return dao.getPendingOrdersCount();
    }

    @GetMapping(value = "/corder/complete" ,produces = "application/json")
    public CustomerOrder getPCompleteOrdersCount(){
        return dao.getPCompleteOrdersCount();
    }
}
