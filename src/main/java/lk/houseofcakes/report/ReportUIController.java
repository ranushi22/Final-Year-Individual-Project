package lk.houseofcakes.report;

import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

@RestController
public class ReportUIController {

    @Autowired
    private UserDao userDao;

    // create mapping ui service [/reportworkingemployee -- return reportworkingemployee ui]
    @RequestMapping(value = "/reportworkingemployee")
    public ModelAndView reportworkingorderUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Report Management : HOC");
        viewEmp.addObject("loggeduser" , auth.getName());
        viewEmp.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        viewEmp.setViewName("reportworkingemployee.html");
        return viewEmp;
    }

    // create mapping ui service [/reportworkingemployee -- return reportworkingemployee ui]
    @RequestMapping(value = "/reportpendingemployee")
    public ModelAndView reportpendingorderUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User logeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Report Management : HOC");
        viewEmp.addObject("logeduser" , auth.getName());
        viewEmp.setViewName("reportpendingemployee.html");
        return viewEmp;
    }

    // create mapping ui service [/reportworkingemployee -- return reportworkingemployee ui]
    @RequestMapping(value = "/reportpayment")
    public ModelAndView samplechartUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User logeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Report Management : HOC");
        viewEmp.addObject("logeduser" , auth.getName());
        viewEmp.setViewName("reportpayment.html");
        return viewEmp;
    }

    // create mapping ui service [/reportworkingemployee -- return reportworkingemployee ui]
    @RequestMapping(value = "/reportincome")
    public ModelAndView IncomeUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User logeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Report Management : HOC");
        viewEmp.addObject("logeduser" , auth.getName());
        viewEmp.setViewName("reportincome.html");
        return viewEmp;
    }

    // create mapping ui service [/reportworkingemployee -- return reportworkingemployee ui]
    @RequestMapping(value = "/reportporderingcount")
    public ModelAndView reportporderingcountUI() {

        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User logeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView viewEmp = new ModelAndView();
        viewEmp.addObject("title" , "Report Management : HOC");
        viewEmp.addObject("logeduser" , auth.getName());
        viewEmp.setViewName("reportporderingcount.html");
        return viewEmp;
    }



}
