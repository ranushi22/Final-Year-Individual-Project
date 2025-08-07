package lk.houseofcakes.ingredient_receivenote;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class IngredientReceiveNoteStatusController {

    @Autowired
    private IngredientReceiveNoteStatusDao dao;

    @GetMapping(value = "/ingredientrnstatus/findall" , produces = "application/json")
    public List<IngredientReceiveNoteStatus> findAll() {
        return dao.findAll();
    }
}
