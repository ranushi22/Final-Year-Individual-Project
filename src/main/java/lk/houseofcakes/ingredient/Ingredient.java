package lk.houseofcakes.ingredient;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

import java.math.BigDecimal;
import java.time.LocalDateTime;


@Entity
@Table(name = "ingredient")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Ingredient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", unique = true)
    private Integer id;

    @Column(name = "code", unique = true)
    @NotNull
    @Length(max = 8)
    private String code;

    @Column(name = "name")
    @NotNull
    private String name;

    @Column(name = "size")
    @NotNull
    private BigDecimal size;

    @Column(name = "rop")
    private Integer rop;

    @Column(name = "roq")
    private Integer roq;

    @Column(name = "note")
    private String note;

    @Column(name = "unit_price")
    @NotNull
    private BigDecimal unit_price;

    @Column(name = "added_datetime")
    @NotNull
    private LocalDateTime added_datetime;

    @Column(name = "update_datetime")
    private LocalDateTime update_datetime;

    @Column(name = "delete_datetime")
    private LocalDateTime delete_datetime;

    @Column(name = "added_userid")  //for map with column
    @NotNull
    private Integer added_userid;

    @Column(name = "update_userid")  //for map with column
    private Integer update_userid;

    @Column(name = "delete_userid")  //for map with column
    private Integer delete_userid;

    @ManyToOne
    @JoinColumn(name = "ingredientstatus_id", referencedColumnName = "id")
    private IngredientStatus ingredientstatus_id;

    @ManyToOne
    @JoinColumn(name = "unit_type_id", referencedColumnName = "id")
    private UnitType unit_type_id;

    @ManyToOne
    @JoinColumn(name = "ingr_category_id", referencedColumnName = "id")
    private IngrCategory ingr_category_id;

    public Ingredient(Integer id, String code, String name,
                      BigDecimal unit_price, IngredientStatus ingredientstatus_id,
                      Integer added_userid, Integer delete_userid){
                            this.id = id;
                            this.code = code;
                            this.name = name;
                            this.unit_price = unit_price;
                            this.ingredientstatus_id = ingredientstatus_id;
                            this.added_userid = added_userid;
                            this.delete_userid = delete_userid;
    }

    public Ingredient(Integer id, String code, String name, BigDecimal unit_price) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.unit_price = unit_price;
    }
}
