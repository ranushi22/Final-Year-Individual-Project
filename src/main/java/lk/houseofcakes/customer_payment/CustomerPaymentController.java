package lk.houseofcakes.customer_payment;

import lk.houseofcakes.customer_order.CustomerOrder;
import lk.houseofcakes.customer_order.CustomerOrderDao;
import lk.houseofcakes.customer_order.CustomerOrderHasCakeItem;
import lk.houseofcakes.customer_order.CustomerOrderStatusDao;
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
public class CustomerPaymentController {

    //create customer payment dao object
    @Autowired
    private CustomerPaymentDao dao;

    @Autowired
    private CustomerOrderDao daoCustomerOrder;

    @Autowired
    private UserDao userDao;

    @Autowired
    private CustomerOrderStatusDao customerOrderStatusDao;

//    @Autowired
//    private CpaymentStatusDao customerPaymentStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    //create ui service [/cpayment -- return cpayment ui]
    @RequestMapping(value = "/cpayment")
    public ModelAndView cpaymentUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewCPay = new ModelAndView();
        viewCPay.addObject("title", "Customer Payment Management : HOC");
        viewCPay.addObject("loggeduser", auth.getName());
        viewCPay.addObject("loggeduserrole", loggeduser.getRoles().iterator().next().getName());
        viewCPay.setViewName("customerpayment.html");
        return viewCPay;
    }

    //create get mapping for get customer all data -- [/customer/findall]
    @GetMapping(value = "/cpayment/findall", produces = "application/json")
    public List<CustomerPayment> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Payment");
        if (!logUserPrivi.get("select")) {
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping(value = "/cpayment")
    public String save(@RequestBody CustomerPayment cpayment) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Payment");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {

            cpayment.setAdded_datetime(LocalDateTime.now()); // set current date time

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode == null || nextCode.equals("") || nextCode.equals(null)) {
                cpayment.setCode("00000001");
            } else {
                cpayment.setCode(nextCode);
            }
            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            cpayment.setAdded_userid(loggedUser.getId());

            dao.save(cpayment);

            CustomerOrder customerOrder = daoCustomerOrder.getReferenceById(cpayment.getCustomer_order_id().getId());
            customerOrder.setBalance_amount(customerOrder.getBalance_amount().add(cpayment.getPaid_amount()));
            for (CustomerOrderHasCakeItem cohi : customerOrder.getCustomerOrderHasCakeItemList()) {
                cohi.setCustomer_order_id(customerOrder);
            }
            daoCustomerOrder.save(customerOrder);

            /// need to change customer order status
            if (cpayment.getCustomerpayment_status_id().getName().equals("Completed")) {
                CustomerOrder customerOrder1 = daoCustomerOrder.getReferenceById(cpayment.getCustomer_order_id().getId());
                customerOrder1.setCustomerorderstatus_id(customerOrderStatusDao.getReferenceById(5));
//                for (CustomerOrderHasCakeItem cohc:customerOrder1.getCustomerOrderHasCakeItemList()){
//                    cohc.setCustomer_order_id(customerOrder1);
//                }
                daoCustomerOrder.save(customerOrder1);
            }

            return "OK";

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }



//    //define service mapping for delete request
//    @Transactional
//    @DeleteMapping(value = "/cpayment")
//    public String delete(@RequestBody CustomerPayment cpayment) {
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Payment");
//
//        if (!logUserPrivi.get("delete")) {
//            return "Delete is Not Completed  : You haven't Privilege";
//
//        }
//
//        try {
//            //delete
//            CustomerPayment extCPay = dao.getReferenceById(cpayment.getId());
//            if (extCPay == null) {
//                return "Delete Not Completed : Customer not exist...!";
//            }
//            extCPay.setCustomerpayment_status_id(customerPaymentStatusDao.getReferenceById(3));
//            extCPay.setDelete_datetime(LocalDateTime.now());
//
//            // user id
//            User loggedUser = userDao.getUserByUserName(auth.getName());
//            cpayment.setDelete_userid(loggedUser.getId());
//
//            dao.save(extCPay);
//
//            return "OK";
//
//        } catch (Exception e) {
//            return "Delete Not Completed : " + e.getMessage();
//        }
//    }

//    // define mapping for update customer [/customer]
//    @Transactional
//    @PutMapping(value = "/cpayment")
//    public String update(@RequestBody CustomerPayment cpayment) {
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Customer Payment");
//
//        if (!logUserPrivi.get("update")) {
//            return "Update is  Not Completed  : You haven't Privilege";
//
//        }
//
//        //need to check duplicate records
//        CustomerPayment extCPay = dao.getReferenceById(cpayment.getId());
//        if (extCPay == null) {
//            return "Update not complete : Customer not available...!";
//        }
//        try {
//
//            cpayment.setUpdate_datetime(LocalDateTime.now());
//
//            //check customer status
//            if (cpayment.getCustomerpayment_status_id().getName().equals("Completed") ||
//                    cpayment.getCustomerpayment_status_id().getName().equals("Not-completed")) {
//
//            }
//
//            // user id
//            User loggedUser = userDao.getUserByUserName(auth.getName());
//            cpayment.setDelete_userid(loggedUser.getId());
//
//            dao.save(cpayment);
//
//            return "OK";
//
//        } catch (Exception e) {
//            return "Update Not Complete : " + e.getMessage();
//        }
//    }
}

//public class ChangeCutomerStatus() {
//    if (count >= 10){
//        CustomerOrderDao.
//    }
//}

