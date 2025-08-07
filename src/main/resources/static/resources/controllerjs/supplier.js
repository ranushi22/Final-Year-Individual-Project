window.addEventListener("load", () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Supplier");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call refresh supplier table
    refreshSupplierTable();

    //call refresh supplier form
    refreshSupplierForm();
});

const refreshSupplierTable = () => {
    //create array for store employee data list

    suppliers = ajaxGetRequest("/supplier/findall")

    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: 'name', datatype: 'string'},
        {property: 'mobile', datatype: 'string'},
        // {property: getSupplyIng, datatype: 'function'},
        {property: getSupplierStatus, datatype: 'function'}];

    //call fill data into table function
    fillDataIntoTable(tableSupplier, suppliers, displayProperty, refillSupplierForm, deleteSupplier, printSupplier, true, userPrivilege);

    //disable delete button
    suppliers.forEach((element, index) => {
        if (element.supplierstatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableSupplier.children[1].children[index].children[5].children[1].disabled = "disabled";
                //supplier table/ body / index by index row / column6
            }
        }
    });


    //call jQuery data table
    $('#tableSupplier').dataTable();
}

// function btnAddOneIngredient() {
//     //get selected ingredient object from all item side into selecteditem variable
//     let selectedIngredient = JSON.parse(selectAllIngredients.value);   //selected ing eka json pass karala, selected ing object eka widiyata variable ekakata da gaththa
//
//     supplier.ingredients.push(selectedIngredient); // add selected ingredient into supplier.supplyIngredients list   //eka supplier ing ekata push kala
//     fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, "code", "name"); //refill selected ingredient side  //a item list eka push kara gena right side eka fill kala
//
//     //get selected ingredient index from allitemlist into extind variable
//     let extind = availableIngredientlist.map(ingredient => ingredient.name).indexOf(selectedIngredient.name);  // aselected item eka available list eke thiyenne koheda kiyala hoya gaththa
//     if (extind != -1) { // check if index exist
//         availableIngredientlist.splice(extind, 1); //remove selected ingredient from all ingredient list   //index ekak thiyanawa nam available list eken splice karanna puluwan
//     }
//     //refill all ingredient side
//     fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, "code", "name");
// }

// function btnAddAllIngredient() {
//
//     //add one by one item into selected ingredient list from all ingredient list
//     availableIngredientlist.forEach(ingredient => {
//         supplier.ingredients.push(ingredient);
//     });
//
//     //refill selected item side
//     fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, "code", "name");
//
//     //set empty for all ingredient list
//     availableIngredientlist = [];
//     //refill all ingredient side
//     fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, "code", "name");
// }

const checkUpdate = () => {
    let updates = "";

    if (supplier.name != oldsupplier.name) {
        updates = updates + "Supplier name is changed...! \n";
    }
    if (supplier.mobile != oldsupplier.mobile) {
        updates = updates + "Supplier mobile is changed...! \n";
    }
    if (supplier.email != oldsupplier.email) {
        updates = updates + "Supplier email is changed...! \n";
    }
    if (supplier.address != oldsupplier.address) {
        updates = updates + "Supplier address is changed...! \n";
    }
    // if (supplier.note != oldsupplier.note) {
    //     updates = updates + "Supplier note is changed...! \n";
    // }
    // if (supplier.supplyIngredients.length != oldsupplier.supplyIngredients.length) {
    //     updates = updates + "Supplier Ingredient is changed...! \n";
    // } else {
    //     let extCount = 0;
    //     for (const newSupplyIngredient of supplier.supplyIngredients) {
    //         for (const oldSupplyIngredient of oldsupplier.supplyIngredients) {
    //             if (newSupplyIngredient.id == oldSupplyIngredient.id) {
    //                 extCount = extCount + 1;
    //             }
    //         }
    //     }
    //     if (extCount != supplier.supplyIngredients.length) {
    //         updates = updates + "Supplier Ingredient is changed...! \n";
    //     }
    // }

    if (supplier.supplierstatus_id != oldsupplier.supplierstatus_id) {
        updates = updates + "Supplier status is changed...! \n";
    }

    return updates;
}

// function btnRemoveOneIngredient() {
//     //get selected item object from selected ingredient side into selected ingredient variable
//     if (selectSupplierIng.value == "") {
//         alert("Please selectItem for remove")
//     } else {
//         let selectedRemoveIng = JSON.parse(selectSupplierIng.value);
//
//         availableIngredientlist.push(selectedRemoveIng); //add selected ingredients into allitem list    //left side ekata push karala refill kala
//         //refill all ingredient side
//         fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, "code", "name");
//
//         //get selected ingredient index from selected ingredient list into extind variable
//         let extind = supplier.ingredients.map(ingredient => ingredient.name).indexOf(selectedRemoveIng.name);   //right side eken remove karala refill kala
//         if (extind != -1) { //check if index exist
//             supplier.ingredients.splice(extind, 1); //remove selected ingredient from selected ingredient list
//         }
//
//         //refill selected ingredient side
//         fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, "code", "name");
//     }
// }

// function btnRemoveAllIngredient() {
//     //add one by one item into selected ingredient list from all ingredient list
//     supplier.ingredients.forEach(ingredient => {
//         availableIngredientlist.push(ingredient);
//     });
//
//     //refill selected item side
//     fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, "code", "name");
//
//     //set empty for all supply ingredients
//     supplier.ingredients = [];
//     //refill all ingredient side
//     fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, "code", "name");
//
//
// }

// function getSupplyIng(ob) {
//     return ob.ingredient_id;
// }

const getSupplierStatus = (rowOb) => {
    if (rowOb.supplierstatus_id.name == 'Active') {
        return '<p class="active-status">' + rowOb.supplierstatus_id.name + '</p>';
    }
    if (rowOb.supplierstatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.supplierstatus_id.name + '</p>';
    }
}


const refreshSupplierForm = () => {
    supplier = {};
    oldsuppplier = null;

    supplier.ingredients = [];   //main object ekata list ekak add kala

    //let allows the variable to be reassigned multiple times, while const creates a variable that cannot be reassigned after it has been assigned a value.
    //get data list for select element
    supplierstatuses = ajaxGetRequest("/supplierstatus/findall");
    fillDataIntoSelect(selectSupplierStatus, 'Select status', supplierstatuses, 'name', 'Active');
    supplier.supplierstatus_id = JSON.parse(selectSupplierStatus.value)

    //left side
    // availableIngredientlist = ajaxGetRequest("/ingredient/listbyavailable");
    // fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, 'code', 'name');
    //
    // //right side
    // fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, 'code', 'name');

    //need to set default color
    textName.style.border = '1px solid #dee2e6';
    textMobile.style.border = '1px solid #dee2e6';
    textEmail.style.border = '1px solid #dee2e6';
    textAddress.style.border = '1px solid #dee2e6';
    selectSupplierStatus.style.border = '2px solid green';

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

//delete supplier record
const deleteSupplier = (rowOb, rowInd) => {
    const supplierConfirm = confirm('Are you sure to delete following supplier \n' + rowOb.name);
    if (supplierConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/supplier", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshSupplierTable();
            formSupplier.reset();
            refreshSupplierForm();
            //need to hide modal
            $('#modalSupplierAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }
}

//create function for check form error
const checkError = () => {

    let errors = "";
    if (supplier.name == null) {
        errors = errors + 'Please enter valid name...! \n';
    }

    if (supplier.mobile == null) {
        errors = errors + 'Please enter valid Mobile...! \n';
    }

    if (supplier.email == null) {
        errors = errors + 'Please enter valid Email...! \n';
    }

    // if (supplier.supplyIngredients.length == 0) {
    //     errors = errors + 'Please select Ingredients...! \n';
    // }

    if (supplier.address == null) {
        errors = errors + 'Please enter valid Address...! \n';
    }

    if (supplier.supplierstatus_id == null) {
        errors = errors + 'Please select supplier status...! \n';
    }

    return errors;
}

//create function for add button
const buttonSupplierAdd = () => {
    console.log("submit");
    console.log(supplier);

    //1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        //2. need to get user confirmation
        let userConfirm = window.confirm('Are you sure to add following supplier...? \n '
            + '\n Name is : ' + supplier.name
            + '\n Mobile is : ' + supplier.mobile
            + '\n Email is : ' + supplier.email
            + '\n Address is : ' + supplier.address
            //+ '\n Note is : ' + supplier.note
            + '\n Supplier Status is : ' + supplier.supplierstatus_id.name);

        if (userConfirm) {
            //3.pass data into back end
            let ServerResponce = ajaxRequestBody("/supplier", "POST", supplier);

            //4. check back end responce
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshSupplierTable();
                formSupplier.reset();
                refreshSupplierForm();
                //need to hide modal
                $('#modalSupplierAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }
    } else {
        alert('Form has some errors \n' + formErrors);
    }
}

//create refill function
const refillSupplierForm = (rowOb, rowInd) => {
    $('#modalSupplierAddForm').modal('show');

    supplier = JSON.parse(JSON.stringify(rowOb));
    oldsupplier = JSON.parse(JSON.stringify(rowOb));

    console.log(supplier);
    console.log(oldsupplier);

    //get data list for select element
    //supplierstatuses = ajaxGetRequest("/supplierstatus/findall");
    fillDataIntoSelect(selectSupplierStatus, 'Select status', supplierstatuses, 'name', supplier.supplierstatus_id.name);

    //left side
    // availableIngredientlist = ajaxGetRequest("/ingredient/listwithouthavesupplier" + supplier.id);
    // fillDataIntoSelectTwo(selectAllIngredients, "", availableIngredientlist, 'code', 'name');
    //
    // //right side
    // fillDataIntoSelectTwo(selectSupplierIng, "", supplier.ingredients, 'code', 'name');

    textName.value = supplier.name;
    textMobile.value = supplier.mobile;
    textEmail.value = supplier.email;
    textAddress.value = supplier.address;

    // if (supplier.note != null)
    //     textNote.value = supplier.note;
    // else textNote.value = "";

    //set valid color for element
    textName.style.border = "2px solid green";
    textMobile.style.border = "2px solid green";
    textEmail.style.border = "2px solid green";
    textAddress.style.border = "2px solid green";
    selectSupplierStatus.style.border = "2px solid green";

    // if(supplier.note != null)
    //     textNote.style.border = "2px solid green";
    // else textNote.style.border = "'1px solid #dee2e6'";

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

//define function for customer update
const buttonSupplierUpdate = () => {
    console.log("Update button");
    console.log(supplier);
    console.log(oldsupplier);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            //cell put services
            let userConfirm = confirm("Are you sure to update following changes...? \n" + updates);
            if (userConfirm) {
                let updateServicesResponces = ajaxRequestBody("/supplier", "PUT", supplier);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshSupplierTable();
                    formSupplier.reset();
                    refreshSupplierForm();
                    //need to hide modal
                    $('#modalSupplierAddForm').modal('hide');
                } else {
                    alert('Update Not Completed...! Have some errors \n' + updateServicesResponces);
                }
            }
        } else {
            alert("Nothing to update...!");
        }
        //cell put services

    } else {
        alert("form has following errors \n" + errors)
    }

    //check form update

    //cell put services
}

//create print function
const printSupplier = (ob, rowInd) => {

    //need to get full object
    const customerPrint = ob;


}





















