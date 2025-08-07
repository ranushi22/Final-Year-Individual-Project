package lk.houseofcakes.login;

import lk.houseofcakes.privilege.Module;
import lk.houseofcakes.privilege.ModuleDao;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;


@RestController
public class LoginController {

    @Autowired
    private UserDao userDao;

    @Autowired
    private ModuleDao moduleDao;
    
    @GetMapping(value = "/login")
    public ModelAndView loginUI(){
        //get loged user authentication object using securitycontextholder
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        ModelAndView loginView = new ModelAndView();
        loginView.addObject("title" , "Login : HOC");
        loginView.addObject("logeduser" , authentication.getName());
        loginView.setViewName("login.html");
        return loginView;
    }

    @GetMapping(value = "/error")
    public ModelAndView errorUI(){
        ModelAndView errorView = new ModelAndView();
        errorView.setViewName("error.html");

        return errorView;
    }

    @GetMapping(value = "/dashboard")
    public ModelAndView dashboardUI(){
        //get loged user authentication object using securitycontextholder
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User loggeduser = userDao.getUserByUserName(auth.getName());
        ModelAndView dashView = new ModelAndView();
        dashView.addObject("title" , "Dashboard : HOC");
        dashView.addObject("loggeduser" , auth.getName());
        dashView.addObject("loggeduserrole" , loggeduser.getRoles().iterator().next().getName());
        //dashView.addObject("loggeduserphoto" , loggeduser.getUsetPgoto());
        dashView.setViewName("dashboard.html");
        return dashView;
    }

//    @RequestMapping(value = "/modulewithuser")
//    public List<Module> getModuleByUser(){
//
//        //get loged user authentication object using securitycontextholder
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//        User loggeduser = userDao.getUserByUserName(auth.getName());
//
//        return moduleDao.getModuleByUser(loggeduser.getUsername());
//    }
    
}
