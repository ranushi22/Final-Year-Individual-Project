package lk.houseofcakes.employee;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import lk.houseofcakes.privilege.Privilege;
import lk.houseofcakes.privilege.PrivilegeController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Sort.Direction;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import jakarta.transaction.Transactional;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;

@RestController
// @RequestMapping(value = "/employee")
public class EmployeeController {

    // create employeedao object
    @Autowired
    private EmployeeDao dao;

    // create employeestatusdao object
    @Autowired
    private EmployeeStatusDao employeeStatusDao;

    @Autowired
    private UserDao userDao;

    //create privilege controller instances
    @Autowired
    private PrivilegeController privilegeController;

    /*  -------dependency inject karaganna eka vidiyak----------
     * public EmployeeController(EmployeeDao dao){
     * this.dao = dao;
     * }
     */

    // create ui service [/employee -- return employee ui]
    @RequestMapping(value = "/employee")
    public ModelAndView employeeUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Employee Management : HOC");
        viewEmp.addObject("loggeduser" , auth.getName());
        viewEmp.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewEmp.setViewName("employee.html");
        return viewEmp;
    }

    
    //create get mapping for get employee list without user account 
    @GetMapping(value = "/employee/listwithoutuseraccount" , produces = "application/json")
    public List<Employee> getEmployeeListWithoutUserAccount(){
        return dao.getEmployeeListWithoutUserAccount();
    }

    //create get mapping for get employee list without user account
    @GetMapping(value = "/employee/driverlist" , produces = "application/json")
    public List<Employee> getDriverList(){
        return dao.getDriverList();
    }
    

    // create get mapping for get employee all data -- [/employee/findall]
    @GetMapping(value = "/employee/findall", produces = "application/json")
    public List<Employee> findAll() {

        // get loged user authentication object using security context in webconfig file
        // type object log wecha userge authentication object

        // login user authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get privilege object using getPrivilegeByUserModule function
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Employee");
        if (!logUserPrivi.get("select")){
            return new ArrayList<>();
        }
        return dao.findAll(Sort.by(Direction.DESC, "id"));
    }

    // create post mapping for save employee record
    @PostMapping(value = "/employee")
    public String save(@RequestBody Employee employee) {

        // authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Employee");

        if (!logUserPrivi.get("insert")) {
            return "Add is Not Completed  : You haven't Privilege";

        }

        try {
            // check unique value

            // gennagannawa employee object eka, pass karana nic eka use karala ,
            // eka check karanawa, check karala return karanawa error eka
            Employee extEmployeeNIC = dao.getEmployeeByNic(employee.getNic());
            if (extEmployeeNIC != null) {
                return "Save not Completed : Insert Nic Already ext...!";
            }

            Employee extEmployeeEmail = dao.getEmployeeByEmail(employee.getEmail());
            if (extEmployeeEmail != null) {
                return "Save not Completed : Insert Email Already ext...!";
            }

            Employee extEmployeeMobile = dao.getEmployeeByMobile(employee.getMobile());
            if (extEmployeeMobile != null) {
                return "Save not Completed : Insert Mobile Already ext...!";
            }

            employee.setAdded_datetime(LocalDateTime.now()); // set current date time

            // emp no auto generated
            String nextEmpNo = dao.getNextEmpNo();
            if (nextEmpNo.equals("") || nextEmpNo.equals(null)) {
                employee.setEmpno("00000001");
            } else {
                employee.setEmpno(nextEmpNo);
            }

            dao.save(employee);

            //need to create user account


            // return "OK";
            return nextEmpNo;

        } catch (Exception e) {
            return "Save Not Completed : " + e.getMessage();
        }
    }

    // define service mapping for delete request
    @Transactional
    @DeleteMapping(value = "/employee")
    public String delete(@RequestBody Employee employee) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Employee");

        if (!logUserPrivi.get("delete")) {
            return "Delete is Not Completed  : You haven't Privilege";

        }


        try {
            // delete
            Employee extEmp = dao.getReferenceById(employee.getId());
            if (extEmp == null) {
                return "Delete Not Completed : Employee not ext...!";
            }
            // dao.delete(employee);
            // dao.delete(dao.getReferenceById(employee.getId()));

            extEmp.setEmployeestatus_id(employeeStatusDao.getReferenceById(3));
            extEmp.setDelete_datetime(LocalDateTime.now());
            dao.save(extEmp);

            // need to in active user account while delete employee
            User extUser = userDao.getUserByEmployee(extEmp.getId());
            if (extUser != null) {
                extUser.setStatus(false);
                userDao.save(extUser);
            }

            return "OK";

        } catch (Exception e) {
            return "Delete Not Completed : " + e.getMessage();
        }
    }

    // define mapping for update employee [/employee]
    @Transactional
    @PutMapping(value = "/employee")
    public String update(@RequestBody Employee employee) {

        //authentication and authorization
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        HashMap<String, Boolean> logUserPrivi = privilegeController.getPrivilegeByUserModule(auth.getName(), "Employee");

        if (!logUserPrivi.get("update")) {
            return "Update is  Not Completed  : You haven't Privilege";

        }

        // need to check duplicate records
        Employee extEmployee = dao.getReferenceById(employee.getId());
        if (extEmployee == null) {
            return "Update not completed : Employee not available...!";
        }

        Employee extEmployeeMobile = dao.getEmployeeByMobile(employee.getMobile());
        if (extEmployeeMobile != null && extEmployeeMobile.getId() != employee.getId()) {
            return "Update not completed : Mobile no already existing...!";
        }

        Employee extEmployeeNic = dao.getEmployeeByNic(employee.getNic());
        if (extEmployeeNic != null && extEmployeeNic.getId() != employee.getId()) {
            return "Update not completed : NIC already existing...!";
        }

        try {

            employee.setUpdate_datetime(LocalDateTime.now());
            dao.save(employee);

            // check employee status and change user status
            if (employee.getEmployeestatus_id().getName().equals("Resign") ||
                    employee.getEmployeestatus_id().getName().equals("Deleted")) {

                User extUser = userDao.getUserByEmployee(employee.getId());
                if (extUser != null) {
                    extUser.setStatus(false);
                    userDao.save(extUser);
                }
            }

            return "OK";

        } catch (Exception e) {
            return "Update Not Complete : " + e.getMessage();
        }
    }
}
