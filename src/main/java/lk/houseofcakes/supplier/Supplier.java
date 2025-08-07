package lk.houseofcakes.supplier;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.ingredient.Ingredient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.time.LocalDateTime;
import java.util.Set;

@Entity
@Table(name = "supplier")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Supplier {

    @Id // for PK
    @GeneratedValue(strategy = GenerationType.IDENTITY) //AI
    @Column(name = "id", unique = true) //for map with column
    private Integer id;

    @Column(name = "code", unique = true)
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

    @Column(name = "email", unique = true)
    @NotNull
    private String email;

    @Column(name = "address")
    private String address;

    @Column(name = "note")
    private String note;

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
    @JoinColumn(name = "supplierstatus_id", referencedColumnName = "id")  // join column condition
    private SupplierStatus supplierstatus_id;

    //user and role has manytomany relationship
//    @ManyToMany(cascade = CascadeType.MERGE)
//    @JoinTable(name = "supplier_has_ingredient" , joinColumns = @JoinColumn(name="supplier_id") ,
//    inverseJoinColumns = @JoinColumn(name = "ingredient_id"))
//    private Set<Ingredient> ingredients;

    public Supplier(Integer id, String name){
        this.id = id;
        this.name = name;
    }
}
