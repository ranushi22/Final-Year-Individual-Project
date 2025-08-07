package lk.houseofcakes.supplier_payment;

import jakarta.transaction.Transactional;
import lk.houseofcakes.customer_payment.CustomerPayment;
import lk.houseofcakes.ingredient_receivenote.IngredientReceiveNote;
import lk.houseofcakes.ingredient_receivenote.IngredientReceiveNoteDao;
import lk.houseofcakes.ingredient_receivenote.IngredientReceiveNoteStatusDao;
import lk.houseofcakes.privilege.PrivilegeController;
import lk.houseofcakes.purchase_order.PurchaseOrder;
import lk.houseofcakes.purchase_order.PurchaseOrderDao;
import lk.houseofcakes.purchase_order.PurchaseStatusDao;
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
public class SupplierPaymentController {

    @Autowired
    private SupplierPaymentDao dao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private SupplierPaymentStatusDao supplierPaymentStatusDao;

    @Autowired
    private IngredientReceiveNoteDao ingredientReceiveNoteDao;

    @Autowired
    private IngredientReceiveNoteStatusDao ingredientReceiveNoteStatusDao;

    @Autowired
    private PurchaseOrderDao purchaseOrderDao;

    @Autowired
    private PurchaseStatusDao purchaseStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    //create ui service [/spayment -- return spayment ui]
    @RequestMapping(value = "/spayment")
    public ModelAndView spaymentUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewSPay = new ModelAndView();
        viewSPay.addObject("title", "Supplier Payment Management : HOC");
        viewSPay.addObject("loggeduser", auth.getName());
        viewSPay.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewSPay.setViewName("supplierpayment.html");
        return viewSPay;
    }

    //create get mapping for get spayment all data -- [/spayment/findall]
    @GetMapping(value = "/spayment/findall", produces = "application/json")
    public List<SupplierPayment> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier Payment");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }

        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping(value = "/spayment")
    public String save(@RequestBody SupplierPayment  spayment) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier Payment");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {

            spayment.setAdded_datetime(LocalDateTime.now()); // set current date time

            User loggedUser = userDao.getUserByUserName(auth.getName());
            spayment.setAdded_userid(loggedUser.getId());

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                spayment.setCode("00000001");
            } else {
                spayment.setCode(nextCode);
            }

            dao.save(spayment);

            //need to change irn status
            if (spayment.getSupplierpayment_status_id().getName().equals("Completed")) {
                IngredientReceiveNote ingredientReceiveNote = ingredientReceiveNoteDao.getReferenceById(spayment.getIngredient_receive_note_id().getId());
                ingredientReceiveNote.setIngredientreceivenote_status_id(ingredientReceiveNoteStatusDao.getReferenceById(2));

                ingredientReceiveNoteDao.save(ingredientReceiveNote);
            }

            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }

//    //define service mapping for delete request
//    @Transactional
//    @DeleteMapping(value = "/spayment")
//    public String delete(@RequestBody SupplierPayment spayment) {
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier Payment");
//
//        if (!logUserPrivi.get("delete")) {
//            return "Delete is Not Completed  : You haven't Privilege";
//
//        }
//
//        try {
//            //delete
//            SupplierPayment extSPay = dao.getReferenceById(spayment.getId());
//            if (extSPay == null) {
//                return "Delete Not Completed : Customer not exist...!";
//            }
//            extSPay.setSupplierpayment_status_id(supplierPaymentStatusDao.getReferenceById(3));
//            extSPay.setDelete_datetime(LocalDateTime.now());
//            dao.save(extSPay);
//
//            return "OK";
//
//        } catch (Exception e) {
//            return "Delete Not Completed : " + e.getMessage();
//        }
//    }
//
//    // define mapping for update customer [/customer]
//    @Transactional
//    @PutMapping(value = "/spayment")
//    public String update(@RequestBody SupplierPayment spayment) {
//
//        //authentication and authorization
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Supplier Payment");
//
//        if (!logUserPrivi.get("update")) {
//            return "Update is  Not Completed  : You haven't Privilege";
//
//        }
//
//        //need to check duplicate records
//        SupplierPayment extSPay = dao.getReferenceById(spayment.getId());
//        if (extSPay == null) {
//            return "Update not complete : Customer not available...!";
//        }
//        try {
//
//            spayment.setUpdate_datetime(LocalDateTime.now());
//
//
//            //check customer status
//            if (spayment.getSupplierpayment_status_id().getName().equals("Completed") ||
//                    spayment.getSupplierpayment_status_id().getName().equals("Not-completed")) {
//
//            }
//
//            dao.save(spayment);
//            return "OK";
//
//        } catch (Exception e) {
//            return "Update Not Complete : " + e.getMessage();
//        }
//    }
}
