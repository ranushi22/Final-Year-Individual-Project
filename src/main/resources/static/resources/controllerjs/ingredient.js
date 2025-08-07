//browser load event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Ingredient");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    ingredientTableRefresh();

    //call form refresh function
    ingredientFormRefresh();

});

//create function for refresh table record
const ingredientTableRefresh = () => {

    //create array for store ingredient data list
    ingredients = ajaxGetRequest("/ingredient/findall")

    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: 'name', datatype: 'string'},
        {property: 'unit_price', datatype: 'amount'},
        //{property: getAddedUser, datatype: 'function'},
        {property: getIngredientStatus, datatype: 'function'}
    ];

    fillDataIntoTable(tableIngredient, ingredients, displayProperty, refillIngredientForm, deleteIngredient, printIngredient, true, userPrivilege);

    //disable delete button
    ingredients.forEach((element, index) => {
        if (element.ingredientstatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableIngredient.children[1].children[index].children[6].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableIngredient').dataTable();

    //desable delete button
}

//const getPurchasePrice = (ob) => {
//    return "Rs. " + parseFloat(ob.purchaseprice).toFixed(2);
//}
// const getAddedUser = (ob) => {
//     //return ob.added_userid.username;
//     let user = ajaxGetRequest("/user/byid/"+ob.added_userid);
//     return user.username;
// }


const getIngredientStatus = (rowOb) => {
    if (rowOb.ingredientstatus_id.name == 'Available') {
        return '<p class="available-status">' + rowOb.ingredientstatus_id.name + '</p>';
    }
    if (rowOb.ingredientstatus_id.name == 'Not available') {
        return '<p class="not-available-status">' + rowOb.ingredientstatus_id.name + '</p>';
    }
    if (rowOb.ingredientstatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.ingredientstatus_id.name + '</p>';
    }
}

//define function for refresh ingredient form
const ingredientFormRefresh = () => {

    ingredient = {};
    oldingredient = null;

    ingredientStatuses = ajaxGetRequest("/ingredientstatus/findall");
    fillDataIntoSelect(selectIngredientStatus, "Select Status", ingredientStatuses, "name", "Available");
    //bind data into ingredient object
    ingredient.ingredientstatus_id = JSON.parse(selectIngredientStatus.value);
    // //set valid color
    // selectIngredientStatus.style.border = "2px solid green";

    ingrcategories = ajaxGetRequest("/ingrcategory/findall");
    fillDataIntoSelect(selectIngrCategory, "Select Category", ingrcategories, "name");

    unittypes = ajaxGetRequest("/unittype/list");
    fillDataIntoSelect(selectUnitType, "Select Unit Type", unittypes, "name");

    //resetIntoDefault([selectCategory, textUnitSize, selectUnitType, textName, textPurchasePrice, textRop, textRoq]);

    //need to set default color
    textUnitSize.style.border = '1px solid #dee2e6';
    textName.style.border = '1px solid #dee2e6';
    textUnitPrice.style.border = '1px solid #dee2e6';
    //textRop.style.border = '1px solid #dee2e6';
    //textRoq.style.border = '1px solid #dee2e6';
    selectIngredientStatus.style.border = '2px solid green';
    selectIngrCategory.style.border = '1px solid #dee2e6';
    selectUnitType.style.border = '1px solid #dee2e6';
    //textNote.style.border = '1px solid #dee2e6';

    //need to empty all element
    selectIngrCategory.value = "";
    selectUnitType.value = "";
    textUnitSize.value = "";
    textName.value = "";
    textUnitPrice.value = "";

    // update button disable
    buttonUpdate.disabled = "disabled";
    $("#buttonUpdate").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAdd.disabled = "";
        $("#buttonAdd").css("cursor", "pointer");
    } else {
        buttonAdd.disabled = "disabled";
        $("#buttonAdd").css("cursor", "not-allowed");
    }
}

//delete ingredient record
const deleteIngredient = (rowOb, rowInd) => {
    const ingredientConfirm = confirm('Are you sure to delete following ingredient \n' + rowOb.name);
    if (ingredientConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/ingredient", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            ingredientTableRefresh();
            formIngredient.reset();
            ingredientFormRefresh();
            //need to hide modal
            $('#modalIngredientAddForm').modal('hide');
        } else {
            alert('Delete Not Successfully...! Have some errors \n' + serverResponce);
        }
    }
}


//define function for generate ingredient name
const generateIngredientName = () => {

    if (selectIngrCategory != "" && textUnitSize.value != "" &&
        selectUnitType.value != "") {

        textName.value = JSON.parse(selectIngrCategory.value).name + " " + textUnitSize.value + " " + JSON.parse(selectUnitType.value).name;
        ingredient.name = textName.value;
        textName.style.border = "2px solid green";
    }
}


//define function for check form error
const checkError = () => {
    let errors = "";

    if (selectIngrCategory.value == "") {
        errors = errors + "Please Select Category...! \n";
    }

    if (textUnitSize.value == "") {
        errors = errors + "Please enter Unit size...! \n";
    }

    if (selectUnitType.value == "") {
        errors = errors + "Please Select Unit type...! \n";
    }

    if (ingredient.name == null) {
        errors = errors + "Please Enter Ingredient name...! \n";
    }
    if (ingredient.unit_price == null) {
        errors = errors + "Please Enter price...! \n";
    }


    return errors;
}

//define function for add item
const buttonIngredientAdd = () => {
    console.log("Submit");
    console.log(ingredient);

    //check form errors
    let errors = checkError();
    if (errors == "") {
        //get user confirmation
        let userConfirm = window.confirm("Are you sure to submit following ingredient details \n"
            + '\n Name : ' + ingredient.name
            + '\n Price : ' + ingredient.unit_price
            + '\n Status id : ' + ingredient.ingredientstatus_id.name);
        if (userConfirm) {
            //call post service
            let postServiceResponce = ajaxRequestBody("/ingredient", "POST", ingredient);
            if (postServiceResponce == "OK") {
                alert("Save Successfully...!");
                ingredientTableRefresh();
                formIngredient.reset();
                ingredientFormRefresh();
                //need to hide modal
                $("#modalIngredientAddForm").modal("hide");
            } else {
                alert("Failed to submit...! \n" + postServiceResponce);
            }
        }
    } else {
        alert("form has following error...\n" + errors);
    }

}

//create refill function
const refillIngredientForm = (rowOb, rowInd) => {
    $('#modalIngredientAddForm').modal('show');

    ingredient = JSON.parse(JSON.stringify(rowOb));
    oldingredient = JSON.parse(JSON.stringify(rowOb));

    console.log(ingredient);
    console.log(oldingredient);

    textUnitSize.value = ingredient.size;
    textName.value = ingredient.name;
    textUnitPrice.value = ingredient.unit_price;
    //textRop.value = ingredient.rop;
    //textRoq.value = ingredient.roq;

    // if(ingredient.note != null) {
    //     textNote.value = ingredient.note;
    // } else {
    //     textNote.value = "";
    // }

    //select Ingredient Category
    fillDataIntoSelect(selectIngrCategory, 'Select category', ingrcategories, 'name',
        ingredient.ingr_category_id.name);

    //select Ingredient Unit type
    fillDataIntoSelect(selectUnitType, 'Select Unit Type', unittypes, 'name',
        ingredient.unit_type_id.name);

    //selectIngredientStatus
    fillDataIntoSelect(selectIngredientStatus, 'Select status', ingredientStatuses, 'name',
        ingredient.ingredientstatus_id.name);

    //add valid color for element
    textUnitSize.style.border = "2px solid green";
    textName.style.border = "2px solid green";
    textUnitPrice.style.border = "2px solid green";
    //textNote.style.border = "2px solid green";
    selectIngrCategory.style.border = "2px solid green";
    selectUnitType.style.border = "2px solid green";
    selectIngredientStatus.style.border = "2px solid green";


    // Add button disable
    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdate.disabled = "";
        $("#buttonUpdate").css("cursor", "pointer");
    } else {
        buttonUpdate.disabled = "disabled";
        $("#buttonUpdate").css("cursor", "not-allowed");
    }

    buttonAdd.disabled = "disabled";
    $("#buttonAdd").css("cursor", "not-allowed");
}

//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (ingredient.ingr_category_id.name != oldingredient.ingr_category_id.name) {
        updates = updates + "Category is change \n";
    }

    if (ingredient.size != oldingredient.size) {
        updates = updates + "Unit size is change \n";
    }

    if (ingredient.unit_type_id.name != oldingredient.unit_type_id.name) {
        updates = updates + "Unit Type is change \n";
    }

    if (ingredient.name != oldingredient.name) {
        updates = updates + "Ingredient Name is change \n";
    }

    if (ingredient.unit_price != oldingredient.unit_price) {
        updates = updates + "Price is change \n";
    }

    // if (ingredient.note != oldingredient.note) {
    //     updates = updates + "Note is change \n";
    // }

    // if (ingredient.rop != oldingredient.rop) {
    //     updates = updates + "ROP is change \n";
    // }
    //
    // if (ingredient.roq != oldingredient.roq) {
    //     updates = updates + "ROQ is change \n";
    //}

    if (ingredient.ingredientstatus_id.name != oldingredient.ingredientstatus_id.name) {
        updates = updates + "Ingredient Status is change \n";
    }

    return updates;
}

//define function for ingredient update

const buttonIngredientUpdate = () => {
    console.log("Update button");
    console.log(ingredient);
    console.log(oldingredient);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            //cell put services
            let userConfirm = confirm("Are you sure to update following changes...? \n" + updates);
            if (userConfirm) {
                let updateServiceResponces = ajaxRequestBody("/ingredient", "PUT", ingredient);
                if (updateServiceResponces == "OK") {
                    alert('Update Successfully...! \n');
                    //need to refresh table and form
                    ingredientTableRefresh();
                    formIngredient.reset();
                    ingredientFormRefresh();
                    //need to hide modal
                    $('#modalIngredientAddForm').modal('hide');
                } else {
                    alert('Update Not Completed...! Have some errors \n' + updateServiceResponces);
                }
            }
        } else {
            alert("Nothing to update...!");
        }
        //cell put services
    } else {
        alert("form has following errors \n" + errors)
    }
}

//create print function
const printIngredient = (ob, rowInd) => {

    //need to get full object
    const printIngredient = ob;

}




















