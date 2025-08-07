package lk.houseofcakes.service;

import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lk.houseofcakes.user.Role;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;

@Service
public class MyUserDetailsService implements UserDetailsService{

    @Autowired
    private UserDao userDao;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws
     UsernameNotFoundException {
        
        System.out.println(username);

        User extUser = userDao.getUserByUserName(username);

        System.out.println(extUser.getUsername());

        Set<GrantedAuthority> userRoles = new HashSet<GrantedAuthority>();

        for (Role role : extUser.getRoles()) {
            userRoles.add(new SimpleGrantedAuthority(role.getName()));
        }

        ArrayList<GrantedAuthority> grantedAuthorities = new
        ArrayList<GrantedAuthority>(userRoles);

        System.out.println(grantedAuthorities);
        

        UserDetails user = new org.springframework.security.core.userdetails.User
        (extUser.getUsername(), extUser.getPassword(), extUser.getStatus(),
         true, true, true, 
           grantedAuthorities);

          return user;
       
    }
    
}
