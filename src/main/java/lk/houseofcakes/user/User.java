package lk.houseofcakes.user;

import java.time.LocalDateTime;
import java.util.Set;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.employee.Employee;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "user")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class User {
    
    @Id
    @Column(name="id" , unique = true)
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name="username" , unique = true)
    @NotNull
    private String username;

    @Column(name="password")
    @NotNull
    private String password;

    @Column(name="email" , unique = true)
    @NotNull
    private String email;

    @Column(name="photopath")
    private String photopath;

    @Column(name="status") 
    @NotNull
    private Boolean status;

    @Column(name="added_datetime")
    @NotNull
    private LocalDateTime added_datetime;

    @Column(name="note")
    private String note;
    
    @ManyToOne//(optional = true) if optional
    @JoinColumn(name= "employee_id" , referencedColumnName = "id")
    private Employee employee_id;
    
    //user and role has manytomany relationship
    @ManyToMany(cascade = CascadeType.MERGE)
    @JoinTable(name = "user_has_role" , joinColumns = @JoinColumn(name="user_id") ,
    inverseJoinColumns = @JoinColumn(name = "role_id"))
    private Set<Role> roles;

    public User(Integer id, String username) {
        this.id = id;
        this.username = username;
    }
    
}
