package lk.houseofcakes.delivery;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.customer_order.CustomerOrder;
import lk.houseofcakes.employee.Employee;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name  = "delivery")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Delivery {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id" , unique = true)  //for map with column
    private Integer id;

    @Column(name = "code" , unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "date")
    @NotNull
    private LocalDate date;

    @Column(name = "added_datetime")
    private LocalDateTime added_datetime;

    @Column(name = "update_datetime")
    private LocalDateTime update_datetime;

    @Column(name = "delete_datetime")
    private LocalDateTime delete_datetime;

    @Column(name = "added_userid", unique = true)  //for map with column
    private Integer added_userid;

    @Column(name = "update_userid", unique = true)  //for map with column
    private Integer update_userid;

    @Column(name = "delete_userid", unique = true)  //for map with column
    private Integer delete_userid;

    @ManyToOne  // relationship format
    @JoinColumn(name = "employee_id", referencedColumnName = "id")  // join column condition
    private Employee employee_id;

    @ManyToOne  // relationship format
    @JoinColumn(name = "deliverystatus_id", referencedColumnName = "id")  // join column condition
    private DeliveryStatus deliverystatus_id;

}
