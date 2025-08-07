package lk.houseofcakes.employee;

import java.time.LocalDateTime;

import org.hibernate.validator.constraints.Length;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity  // applied as an entity class   --- JPA ta kiyanawa me class eka read karanna kiyala
@Table(name = "employee")   // for map with given table
@Data // generate setters and getter... etc
@NoArgsConstructor  // generate default constructor
@AllArgsConstructor // all argument constructor , automatically generate karanwa

public class Employee {

    // meka default constuctor eken NoArgsConstructor eka hadala denawa
//    public Employee() {
//    }

// @AllArgsConstructor nathuwa thibunoth
//    public Employee(Integer id, String empno, String fullname, String callingname, String nic, String email, String mobile, String landno, String address, String note, String gender, String civilstatus, String dateofbirth, LocalDateTime added_datetime, LocalDateTime update_datetime, LocalDateTime delete_datetime, EmployeeStatus employeestatus_id, Designation designation_id) {
//        this.id = id;
//        this.empno = empno;
//        this.fullname = fullname;
//        this.callingname = callingname;
//        this.nic = nic;
//        this.email = email;
//        this.mobile = mobile;
//        this.landno = landno;
//        this.address = address;
//        this.note = note;
//        this.gender = gender;
//        this.civilstatus = civilstatus;
//        this.dateofbirth = dateofbirth;
//        this.added_datetime = added_datetime;
//        this.update_datetime = update_datetime;
//        this.delete_datetime = delete_datetime;
//        this.employeestatus_id = employeestatus_id;
//        this.designation_id = designation_id;
//    }

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id" , unique = true)  //for map with column
    private Integer id;

    @Column(name = "empno" , unique = true)
    @NotNull
    @Length(max = 8)
    private String empno;

    @Column(name = "fullname")
    @NotNull
    //@Pattern(regexp = "" , message ="") //use only string
    private String fullname;

    @Column(name = "callingname")
    @NotNull
    private String callingname;

    // write getters/setters for calling name
    //meka auto karanawa lombok wala inna @Data kiyana annotation eken
//    public void setCallingName(String callingname){
//        this.callingname = callingname;
//    }
//    public String getCallingName(){
//        return this.callingname;
//    }

    @Column(name = "nic" , unique = true)
    @NotNull
    @Length(max = 12, min = 10)
    private String nic;

    @Column(name = "email" , unique = true)
    @NotNull
    private String email;

    @Column(name = "mobile")
    @NotNull
    @Length(max = 10)
    private String mobile;

    @Column(name = "landno")
    @Length(max = 10)
    private String landno;

    @Column(name = "address")
    @NotNull
    private String address;

    @Column(name = "note")
    private String note;

    @Column(name = "gender")
    @NotNull
    private String gender;

    @Column(name = "civilstatus")
    @NotNull
    private String civilstatus;

    @Column(name = "dateofbirth")
    @NotNull
    private String dateofbirth;

    @Column(name = "added_datetime")
    private LocalDateTime added_datetime;

    @Column(name = "update_datetime")
    private LocalDateTime update_datetime;

    @Column(name = "delete_datetime")
    private LocalDateTime delete_datetime;

    @ManyToOne  // relationship format
    @JoinColumn(name = "employeestatus_id" , referencedColumnName = "id")  // join column condition
    private EmployeeStatus employeestatus_id;   // FK eken represent karanne another table ekak and eke PK

    @ManyToOne
    @JoinColumn(name = "designation_id" , referencedColumnName ="id")
    private Designation designation_id;


}
