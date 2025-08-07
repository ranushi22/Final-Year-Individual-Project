package lk.houseofcakes;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
//import org.springframework.web.servlet.ModelAndView;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import lk.houseofcakes.employee.EmployeeDao;
import lk.houseofcakes.user.Role;
import lk.houseofcakes.user.RoleDao;
import lk.houseofcakes.user.User;
import lk.houseofcakes.user.UserDao;

@SpringBootApplication
@RestController// severlet container ekata me class eke implement karala thiyana mapping add kara ganna one, apita use karnna one nam...
public class HouseofcakesApplication {

	@Autowired
	private BCryptPasswordEncoder bCryptPasswordEncoder;

	@Autowired
	private EmployeeDao employeeDao;

	@Autowired
	private RoleDao roleDao;

	@Autowired
	private UserDao userDao;

	public static void main(String[] args) {
		SpringApplication.run(HouseofcakesApplication.class, args);

		System.out.println("House of Cakes");
	}

	@GetMapping(value = "/createadmin")
	public String generateAdmin() {

		User adminUser = new User();
		adminUser.setUsername("Admin");
		adminUser.setPassword(bCryptPasswordEncoder.encode("12345"));
		adminUser.setEmail("admin@gmail.com");
		adminUser.setStatus(true);
		adminUser.setAdded_datetime(LocalDateTime.now());

		adminUser.setEmployee_id(employeeDao.getReferenceById(1));

		Set<Role> roles = new HashSet<Role>();
		roles.add(roleDao.getReferenceById(1));
		adminUser.setRoles(roles);

		userDao.save(adminUser);

		return "<script> window.location.replace('http://localhost:8080/login'); </script>";

	}
}