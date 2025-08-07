package lk.houseofcakes.delivery;

import jakarta.transaction.Transactional;
import lk.houseofcakes.customer_payment.CustomerPayment;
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
public class DeliveryController {

    @Autowired
    private DeliveryDao dao;

    @Autowired
    private UserDao userDao;

    @Autowired
    private DeliveryStatusDao deliveryStatusDao;

    @Autowired
    private PrivilegeController privilegeController;

    //create ui service [/delivery -- return delivery ui]
    @RequestMapping(value = "/delivery")
    public ModelAndView deliveryUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewDeli = new ModelAndView();
        viewDeli.addObject("title", "Delivery Management : HOC");
        viewDeli.addObject("loggeduser", auth.getName());
        viewDeli.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewDeli.setViewName("delivery.html");
        return viewDeli;
    }

    //create get mapping for get delivery all data -- [/delivery/findall]
    @GetMapping(value = "/delivery/findall", produces = "application/json")
    public List<Delivery> findAll() {

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Delivery");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping(value = "/delivery")
    public String save(@RequestBody Delivery  delivery) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Delivery");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {

            delivery.setAdded_datetime(LocalDateTime.now()); // set current date time

            // customer code auto generated
            String nextCode = dao.getNextCode();
            if (nextCode.equals("") || nextCode.equals(null)) {
                delivery.setCode("00000001");
            } else {
                delivery.setCode(nextCode);
            }
            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            delivery.setAdded_userid(loggedUser.getId());

            dao.save(delivery);
            return nextCode;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }

    }

    //define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/delivery")
    public String delete(@RequestBody Delivery delivery) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Delivery");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }

        try {
            //delete
            Delivery extDeli = dao.getReferenceById(delivery.getId());
            if (extDeli == null) {
                return "Delete Not Completed : Delivery not exist...!";
            }
            extDeli.setDeliverystatus_id(deliveryStatusDao.getReferenceById(4));
            extDeli.setDelete_datetime(LocalDateTime.now());

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            delivery.setDelete_userid(loggedUser.getId());

            dao.save(extDeli);

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update delivery
    @Transactional
    @PutMapping(value = "/delivery")
    public String update(@RequestBody Delivery delivery) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Delivery");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        //need to check duplicate records
        Delivery extDeli = dao.getReferenceById(delivery.getId());
        if (extDeli == null) {
            return "Update not complete : Delivery not available...!";
        }
        try {

            delivery.setUpdate_datetime(LocalDateTime.now());

            //check customer status
            if (delivery.getDeliverystatus_id().getName().equals("Delivered") ||
                    delivery.getDeliverystatus_id().getName().equals("Pending") ||
                    delivery.getDeliverystatus_id().getName().equals("Cancelled")) {

            }

            // user id
            User loggedUser = userDao.getUserByUserName(auth.getName());
            delivery.setDelete_userid(loggedUser.getId());

            dao.save(delivery);

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }

}
