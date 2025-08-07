package lk.houseofcakes.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
//import org.springframework.security.config.annotation.web.configuration.WebSecurityConfiguration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class WebConfig {
    
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity httpSecurity) throws Exception{
        httpSecurity.authorizeHttpRequests(auth -> {
            auth
            .requestMatchers("/resources/**").permitAll()
            .requestMatchers("/createadmin").permitAll()
            .requestMatchers("/login").permitAll()
            .requestMatchers("/error").permitAll()
            .requestMatchers("/dashboard").hasAnyAuthority("Admin" , "Manager" , "Cashier" , "Store-Manager", "Cake Decorator")
            .requestMatchers("/employee/**").hasAnyAuthority("Admin" , "Manager")
            .requestMatchers("/user/**").hasAnyAuthority("Admin" , "Manager")
            .requestMatchers("/privilege/**").hasAnyAuthority("Admin" , "Manager",  "Store-Manager", "Cake Decorator","Cashier")
            .requestMatchers("/ingredient/**").hasAnyAuthority("Admin" , "Manager", "Store-Manager")
            .requestMatchers("/supplier/**").hasAnyAuthority("Admin" , "Manager", "Store-Manager")
            .requestMatchers("/spayment/**").hasAnyAuthority("Admin" , "Manager", "Store-Manager")
            .requestMatchers("/porder/**").hasAnyAuthority("Admin" , "Manager", "Store-Manager")
            .requestMatchers("/customer/**").hasAnyAuthority("Admin" , "Manager", "Cashier", "Cake Decorator")
            .requestMatchers("/corder/**").hasAnyAuthority("Admin" , "Manager", "Cashier", "Cake Decorator", "Store-Manager")
            .requestMatchers("/cpayment/**").hasAnyAuthority("Admin" , "Manager", "Cashier")
            .requestMatchers("/delivery/**").hasAnyAuthority("Admin" , "Manager", "Cashier")
            .requestMatchers("/cakeitem/**").hasAnyAuthority("Admin" , "Manager", "Cashier", "Cake Decorator")
            .requestMatchers("/ingredientrn/**").hasAnyAuthority("Admin" , "Manager","Store-Manager")
            .requestMatchers("/inventory/**").hasAnyAuthority("Admin" , "Manager", "Store-Manager", "Cake Decorator")
            .requestMatchers("/production/**").hasAnyAuthority("Admin" , "Manager", "Cake Decorator")

            .anyRequest().authenticated();
        })
        //login form detail
        .formLogin(login -> {
            login.loginPage("/login")
            .defaultSuccessUrl("/dashboard", true)
            .failureUrl("/login?error=usernamepassworderror")
            .usernameParameter("username")
            .passwordParameter("password");
        })
        //logout
        .logout(logout -> {
            logout
            .logoutUrl("/logout")
            .logoutSuccessUrl("/login");
        })

        //exception
        .exceptionHandling(exception -> {
            exception.accessDeniedPage("/error");
        })
        .csrf(csrf -> {
            csrf.disable();
        });

        return httpSecurity.build();
    }

    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder2(){
        bCryptPasswordEncoder = new BCryptPasswordEncoder();
        return bCryptPasswordEncoder;
    }
}











