package lk.houseofcakes.ingredient;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class IngrCategoryController {

    @Autowired
    private IngrCategoryDao dao;

    @GetMapping(value = "/ingrcategory/findall" , produces = "application/json")
    public List<IngrCategory> getAllData(){
        return dao.findAll();
    }

}
