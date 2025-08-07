package lk.houseofcakes.user;

import jakarta.persistence.GeneratedValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ChangeUserProfileController {

    @Autowired
    private UserDao userDao;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @GetMapping(value = "/loggeduser", produces = "application/json")
    public User getLoggedUser () {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User loggedUser = userDao.getUserByUserName(auth.getName());
        loggedUser.setPassword(null);
        return loggedUser;
    }

    @PutMapping(value = "/changeuser")
    public String userUpdate(@RequestBody User user){
        try {
            User extUser = userDao.getById(user.getId());
            if (user.getPassword() != null) {
                if (bCryptPasswordEncoder.matches(user.getPassword(), extUser.getPassword())) {
                    return "User profile change not completed : Password name as previous password";

                } else {
                    user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
                }
            } else {
                user.setPassword(extUser.getPassword());
            }
            userDao.save(user);

            return "OK";

        } catch (Exception e) {
            return "User profile change not completed : " + e.getMessage();
        }
    }
}
