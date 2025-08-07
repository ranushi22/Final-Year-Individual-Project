package lk.houseofcakes.customer;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.LocalDateTime;

@Entity  // applied as an entity class
@Table(name = "customer")   // for map with given table
@Data // generate setters and getter... etc
@NoArgsConstructor  // generate default constructor
@AllArgsConstructor // all argument constructor

public class Customer {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id" , unique = true)  //for map with column
    private Integer id;

    @Column(name = "code" , unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "name")
    @NotNull
    private String name;

    @Column(name = "mobile")
    @NotNull
    @Length(max = 10)
    private String mobile;

    @Column(name = "email" , unique = true)
    @NotNull
    private String email;

    @Column(name = "address")
    @NotNull
    private String address;

    @Column(name = "note")
    private String note;

    @Column(name = "added_datetime")
    private LocalDateTime added_datetime;

    @Column(name = "update_datetime")
    private LocalDateTime update_datetime;

    @Column(name = "delete_datetime")
    private LocalDateTime delete_datetime;

    @Column(name = "added_userid" , unique = true)  //for map with column
    private Integer added_userid;

    @Column(name = "update_userid" , unique = true)  //for map with column
    private Integer update_userid;

    @Column(name = "delete_userid" , unique = true)  //for map with column
    private Integer delete_userid;

//    @ManyToOne  // relationship format
//    @JoinColumn(name = "customerstatus_id" , referencedColumnName = "id")  // join column condition
//    private CustomerStatus customerstatus_id;

}




