package lk.houseofcakes.purchase_order;

import jakarta.transaction.Transactional;
import lk.houseofcakes.delivery.Delivery;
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
public class PurchaseOrderController {

    //create Purchase order dao dao object
    @Autowired
    private PurchaseOrderDao dao;

    @Autowired
    private UserDao userDao;

    //create purchse order status dao object
    @Autowired
    private PurchaseStatusDao purchaseStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    @RequestMapping(value = "/porder")
    public ModelAndView purchaseorderUI() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewPo = new ModelAndView();
        viewPo.addObject("title", "Purchase Order Management : HOC");
        viewPo.addObject("loggeduser", auth.getName());
        viewPo.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewPo.setViewName("porder.html");
        return viewPo;
    }

    //create get mapping for get purchase oder all data
    @GetMapping(value = "/porder/findall", produces = "application/json")
    public List<PurchaseOrder> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    //create get mapping for get purchase oder all data
    @GetMapping(value = "/porder/requestedlist", produces = "application/json")
    public List<PurchaseOrder> getRequestedPorderList() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getRequestedPorderList();
    }

    //create get mapping for get purchase oder all data
    @GetMapping(value = "/porder/listbysupplier/{supplier_id}", produces = "application/json")
    public List<PurchaseOrder> getPorderListbySupplier(@PathVariable("supplier_id") Integer supplier_id) {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.getPorderListbySupplier(supplier_id);
    }


    @PostMapping(value = "/porder")
    public String save(@RequestBody PurchaseOrder purchaseOrder) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {

            purchaseOrder.setAdded_datetime(LocalDateTime.now()); // set current date time

            // set added user id
            //purchaseOrder.setAdded_userid(userDao.getUserByUserName(auth.getName()).getId());
            User loggedUser = userDao.getUserByUserName(auth.getName());

            //set added date time
            purchaseOrder.setAdded_userid(loggedUser.getId());

            // set code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                purchaseOrder.setCode("00000001");
            } else {
                purchaseOrder.setCode(nextCode);
            }
            //String nextnumber = dao.getNextNumber();
            //if(nextnumber == null) {
            //       nextnumber = LocalDate.now().getYear()+ "000001";
            // }

            //purchaseOrder.setPurchaseOrderCode(nextnumber);

            for (PurchaseOrderHasIngredient pohi : purchaseOrder.getPurchaseOrderHasIngredientList()) {
                pohi.setPurchase_id(purchaseOrder);
            }

            dao.save(purchaseOrder);
            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }


    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/porder")
    public String delete(@RequestBody PurchaseOrder purchaseOrder) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            PurchaseOrder extPo = dao.getReferenceById(purchaseOrder.getId());
            if (extPo == null) {
                return "Delete not Completed : Purchase Order not exist...!";
            }
            extPo.setPurchasestatus_id(purchaseStatusDao.getReferenceById(4));
            extPo.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            purchaseOrder.setDelete_userid(loggedUser.getId());


            for (PurchaseOrderHasIngredient pohi : extPo.getPurchaseOrderHasIngredientList()) {
                pohi.setPurchase_id(extPo);
            }

            dao.save(extPo);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update customer [/customer]
    @Transactional
    @PutMapping(value = "/porder")
    public String update(@RequestBody PurchaseOrder purchaseOrder) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Purchase Order");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        PurchaseOrder extPo = dao.getReferenceById(purchaseOrder.getId());
        if (extPo == null) {
            return "Update not complete : Porder not available...!";
        }
        try {

            purchaseOrder.setUpdate_datetime(LocalDateTime.now());

            //check status
            if (purchaseOrder.getPurchasestatus_id().getName().equals("Requested") ||
                    purchaseOrder.getPurchasestatus_id().getName().equals("Received")) {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            purchaseOrder.setUpdate_userid(loggedUser.getId());

            for (PurchaseOrderHasIngredient pohi : purchaseOrder.getPurchaseOrderHasIngredientList()) {
                pohi.setPurchase_id(purchaseOrder);
            }
            dao.save(purchaseOrder);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}
