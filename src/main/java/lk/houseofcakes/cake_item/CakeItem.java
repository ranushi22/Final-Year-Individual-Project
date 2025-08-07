package lk.houseofcakes.cake_item;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lk.houseofcakes.customer_order.CustomerOrderHasCakeItem;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "cake_item")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class CakeItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id" , unique = true)
    private Integer id;

    @Column(name = "code", unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "name")
    @NotNull
    private String name;

    @Column(name = "weight")
    @NotNull
    private String weight;

    @Column(name = "price")
    @NotNull
    private BigDecimal price;

    @Column(name = "service_chg")
    private BigDecimal service_chg;

    @Column(name = "total_price")
    private BigDecimal total_price;

    @Column(name = "discount")
    private BigDecimal discount;

    @Column(name = "cake_photo")
    private byte[] cake_photo;

    @Column(name = "cake_photo_name")
    private String cake_photo_name;

//    @Column(name = "note")
//    private String note;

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
    @JoinColumn(name = "cakeitemstatus_id", referencedColumnName = "id")  // join column condition
    private CakeItemStatus cakeitemstatus_id;

    @ManyToOne // relationship format
    @JoinColumn(name = "cake_category_id", referencedColumnName = "id")  // join column condition
    private CakeCategory cake_category_id;

    @ManyToOne // relationship format
    @JoinColumn(name = "cake_type_id", referencedColumnName = "id")  // join column condition
    private CakeType cake_type_id;

    @ManyToOne // relationship format
    @JoinColumn(name = "weight_type_id", referencedColumnName = "id")  // join column condition
    private WeightType weight_type_id;

    @OneToMany(mappedBy = "cake_item_id", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CakeItemHasIngredient> cakeItemHasIngredientList;

    public CakeItem(Integer id, String code, String name, BigDecimal price){
        this.id = id;
        this.code = code;
        this.name = name;
        this.price = price;
        //this.cakeitemstatus_id = cakeitemstatus_id;
    }

    public CakeItem(Integer id, String code, String name){
        this.id = id;
        this.code = code;
        this.name = name;
    }

}
