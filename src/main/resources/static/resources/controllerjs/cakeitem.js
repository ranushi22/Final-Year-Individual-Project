//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Cake Item");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshCakeitemTable();

    //call form refresh function
    refreshCakeitemForm();

    //call category form refresh function
    refreshCategoryForm();

    //call cake type form refresh function
    //refreshCakeTypeForm();

});

//create function for refresh table record
const refreshCakeitemTable = () => {
    //create array for store employee data list

    cakeitems = ajaxGetRequest("/cakeitem/findall");

    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: 'name', datatype: 'string'},
        {property: 'cake_photo', datatype: 'photoarray'},
        {property: 'total_price', datatype: 'amount'},
        {property: getCakeitemStatus, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility, privilegeOb);
    fillDataIntoTable(tableCakeitem, cakeitems, displayProperty, refillCakeitemForm, deleteCakeitem, printCakeitem, true, userPrivilege);

    //disable delete button
    cakeitems.forEach((element, index) => {
        if (element.cakeitemstatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableCakeitem.children[1].children[index].children[6].children[1].disabled = "disabled";
            }
        }
    });


    //call jQuery data table
    $('#tableCakeitem').dataTable();

}

// const getPrice = (ob) => {
//     return "Rs." + parseFloat(ob.price).toFixed(2);  //toFixed karapu gaman string walata maru wenawa
// }

// const getAddedUser = (ob) => {
//     //return ob.addeduser_id.username;
//     let user = ajaxGetRequest("/user/byid"+ ob.deleteuser);
//     return user.username;
// }

const getCakeitemStatus = (rowOb) => {
    if (rowOb.cakeitemstatus_id.name == 'Available') {
        return '<p class="available-status">' + rowOb.cakeitemstatus_id.name + '</p>';

    }
    if (rowOb.cakeitemstatus_id.name == 'Not-available') {
        return '<p class="not-available-status">' + rowOb.cakeitemstatus_id.name + '</p>';

    }
    if (rowOb.cakeitemstatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.cakeitemstatus_id.name + '</p>';

    }
}

//create function for refresh customer form
const refreshCakeitemForm = () => {

    cake_item = {};
    oldcakeitem = null;

    cake_item.cakeItemHasIngredientList = [];

    cakeitemstatuses = ajaxGetRequest("/cakeitemstatus/findall")
    fillDataIntoSelect(selectCakeitemStatus, 'Select status', cakeitemstatuses, 'name', 'Available');
    cake_item.cakeitemstatus_id = JSON.parse(selectCakeitemStatus.value);

    categories = ajaxGetRequest("/cakecategory/findall")
    fillDataIntoSelect(selectCakecategory, 'Select Category', categories, 'name');

    caketypes = ajaxGetRequest("/caketype/findall")
    fillDataIntoSelect(selectCaketype, 'Select cake type', caketypes, 'name');

    weighttypes = ajaxGetRequest("/weighttype/findall")
    fillDataIntoSelect(selectWeightType, 'Select weight type', weighttypes, 'name');

    cake_item.cake_photo = null;
    fileCakePhoto.files = null;
    imgCakePhoto.src = "resources/images/bg26.jpg";
    textCakePhoto.value = "";

    //need to set default color
    textWeight.style.border = '1px solid #dee2e6';
    textName.style.border = '1px solid #dee2e6';
    textPrice.style.border = '1px solid #dee2e6';
    //textNote.style.border = '1px solid #dee2e6';
    selectCakeitemStatus.style.border = '2px solid green';
    selectCakecategory.style.border = '1px solid #dee2e6';
    selectCaketype.style.border = '1px solid #dee2e6';
    selectWeightType.style.border = '1px solid #dee2e6';
    textCakePhoto.style.border = '1px solid #dee2e6';
    //textDiscount.style.border = '1px solid #dee2e6';

    //need to empty all static elements
    textWeight.value = "";
    textName.value = "";
    //textPrice.value = "";
    //textNote.value = "";
    textCakePhoto.value = "";

    // update button disable
    buttonUpdateCakeItem.disabled = "disabled";
    //buttonEmployeeUpdate.style.cursor = "not-allowed";
    $("#buttonUpdateCakeItem").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddCakeItem.disabled = "";
        $("#buttonAddCakeItem").css("cursor", "pointer");
    } else {
        buttonAddCakeItem.disabled = "disabled";
        $("#buttonAddCakeItem").css("cursor", "not-allowed");
    }

    //call refresh inner form and table
    refreshInnerIngFormAndTable();
}

//define function for refresh inner form and table
const refreshInnerIngFormAndTable = () => {

    // refresh inner form
    ciingredient = {};
    oldciingredient = null;
    ciingredient.ingredients = new Array();

    //all lists comes from ingredient table...
    ingredients = ajaxGetRequest("/ingredient/listbyavailable");
    fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");
    selectIngredient.disable = false;

    //other way
    // ingredients = ajaxGetRequest("/ingredient/listbyavailable");
    // fillDataIntoDataList(dataListIng, ingredients, "code", "name");
    // textIngName.disable = false;
    //textIngName.value = "";
    //textIngName.style.border = "1px solid #dee2e6"

//set value empty and set color into default
    selectIngredient.value = "";
    selectIngredient.style.border = "1px solid #dee2e6"
    textUnitPrice.value = "";
    textUnitPrice.style.border = "1px solid #dee2e6"
    textquantity.value = "";
    textquantity.style.border = "1px solid #dee2e6"
    textLinePrice.value = "";
    textLinePrice.style.border = "1px solid #dee2e6"


    //need to refresh inner table

    const columns = [
        {property: getIngredientName, datatype: 'function'},
        {property: getUnitPrice, datatype: 'function'},
        {property: 'quantity', datatype: 'string'},
        {property: getLinePrice, datatype: 'function'}];

    //need to refresh inner table
    fillDataIntoInnerTable(tableCakeIng, cake_item.cakeItemHasIngredientList, columns, deleteInnerIng, true);

    if (selectCaketype.value != "") {
        let tPrice = 0.00;
        let productioncost = parseFloat(JSON.parse(selectCaketype.value).production_cost);
        let profitrate = parseFloat(JSON.parse(selectCaketype.value).profit_rate);
        cake_item.cakeItemHasIngredientList.forEach(element => {
            tPrice = parseFloat(tPrice) + parseFloat(element.line_price);
        });
        let itemcakePrice = parseFloat(productioncost) + parseFloat(tPrice);
        var number = (itemcakePrice + (itemcakePrice * profitrate / 100))
        textPrice.value = parseFloat(Math.round(number / 100) * 100).toFixed(2);

        if (tPrice == 0.00) {
            cake_item.price = null;
            textPrice.style.border = "1px solid #dee2e6";
        } else {
            textPrice.style.border = "2px solid green";
            cake_item.price = textPrice.value;
        }
    }
}

const getIngredientName = (ob) => {
    return ob.ingredient_id.name;
}

//parse float eken float widiyata convert unata, tofixed kalama string wenawa,
const getUnitPrice = (ob) => {
    return parseFloat(ob.unit_price).toFixed(2);
}

const getLinePrice = (ob) => {
    return parseFloat(ob.line_price).toFixed(2);
}

const deleteInnerIng = (ob, rowind) => {

    let userConfirm = confirm("Are you sure to delete following ingredient.... ? \n" + ob.ingredient_id.name);
    if (userConfirm) {
        cake_item.cakeItemHasIngredientList.splice(rowind, 1);
        alert("Delete Successfully..!")
        refreshInnerIngFormAndTable();

    }
}

const checkAvailability = () => {

    let selectedIng = JSON.parse(selectIngredient.value);

    let extind = cake_item.cakeItemHasIngredientList.map(ciing => ciing.ingredient_id.id).indexOf(selectedIng.id);
    if (extind != -1) {
        alert("Selected Ingredient Allready exist..!");
        ingredients = ajaxGetRequest("/ingredient/findall");
        fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");
        selectIngredient.style.border = "1px solid #dee2e6";
        ciingredient.ingredient_id = null;
    } else {
        textUnitPrice.value = parseFloat(selectedIng.unit_price).toFixed(2);
        textUnitPrice.style.border = "2px solid green";
        ciingredient.unit_price = textUnitPrice.value;
        textUnitPrice.disabled = "disabled";
    }
}

const calculateLinePrice = () => {

    //textquantity ,
    if (new RegExp('^(([1-9]{1}[0-9]{0,3})||([0-9]{1}[0-9]{0,3}[.][0-9]{1,3}))$').test(textquantity.value)) {
        textLinePrice.value = (parseFloat(textquantity.value) * parseFloat(textUnitPrice.value)).toFixed(2);
        textLinePrice.style.border = "2px solid green";
        textquantity.style.border = "2px solid green";
        ciingredient.quantity = textquantity.value;
        ciingredient.line_price = textLinePrice.value;
        buttonInnerIngAdd.disabled = "";

    } else {
        buttonInnerIngAdd.disabled = "disabled";
        textquantity.style.border = "2px solid red";
        textLinePrice.value = "";
        ciingredient.quantity = null;
        ciingredient.line_price = null;
    }
}

const checkInnerFormError = () => {
    let errors = "";

    if (ciingredient.ingredient_id == null) {
        errors = errors + "Please Select Ingredient...! \n";

    }

    if (ciingredient.unit_price == null) {
        errors = errors + "Please Enter Unit Price...! \n";

    }

    if (ciingredient.quantity == null) {
        errors = errors + "Please Enter Quantity...! \n";

    }

    if (ciingredient.line_price == null) {
        errors = errors + "Please Enter Line Price...! \n";

    }

    return errors;

}


const buttonInnerIngAdd = () => {

    //need to check errors
    let errors = checkInnerFormError();

    if (errors == "") {
        // get user confirmation
        let userConfirm = confirm("Are you sure to add ingredient.. ?");
        if (userConfirm) {
            // add object in to array
            alert("Save successfully...!");
            cake_item.cakeItemHasIngredientList.push(ciingredient);
            refreshInnerIngFormAndTable();

        }
    } else {
        alert("Save not successfully...! has some error \n" + errors);
    }

}
//delete cake item record
const deleteCakeitem = (rowOb, rowInd) => {
    const customerConfirm = confirm('Are you sure to delete following cake item \n' + rowOb.name);
    if (customerConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/cakeitem", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshCakeitemTable();
            formCakeitem.reset();
            refreshCakeitemForm();
            //need to hide modal
            $('#modalCakeitemAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }


}


//create function for check form error
const checkError = () => {

    let errors = "";

    if (cake_item.cake_category_id.name == null) {
        errors = errors + 'Please select category...! \n';
    }

    if (cake_item.cake_type_id.name == null) {
        errors = errors + 'Please select cake type...! \n';
    }

    if (cake_item.weight == null) {
        errors = errors + 'Please enter weight...! \n';
    }

    if (cake_item.weight_type_id.name == null) {
        errors = errors + 'Please select weight type...! \n';
    }

    if (cake_item.name == null) {
        errors = errors + 'Please enter valid name...! \n';
    }

    if (cake_item.cakeItemHasIngredientList.length == 0) {
        errors = errors + 'Please add order ingredients...! \n';
    }

    if (cake_item.price == null) {
        errors = errors + 'Please enter price...! \n';
    }

    // if (cake_item.discount == null){
    //     errors= errors + 'Please enter discount...! \n';
    // }

    if (cake_item.cakeitemstatus_id.name == null) {
        errors = errors + 'Please select status...! \n';
    }

    return errors;
}

//create function for add button
const buttonCakeitemAdd = () => {
    console.log("Submit");
    console.log(cake_item);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following cake item...? \n '
            + '\n Name is : ' + cake_item.name
            + '\n Price is : ' + cake_item.price
            + '\n Cake item Status is : ' + cake_item.cakeitemstatus_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            //call response request function and pass the required parameter.
            // define karala thiyanawa variable ekak, ekata assign karagannawa me function eke output eka
            //eka check karanawa output eke thiyana msg eka okay da nadda kiyala
            let ServerResponce = ajaxRequestBody("/cakeitem", "POST", cake_item);

            // 4. check back end responce
            //if (ServerResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshCakeitemTable();
                formCakeitem.reset();
                refreshCakeitemForm();
                //need to hide modal
                $('#modalCakeitemAddForm').modal('hide');
            } else {
                alert('Save Sucessfully...!  \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillCakeitemForm = (rowOb, rowInd) => {
    $('#modalCakeitemAddForm').modal('show');

    cake_item = JSON.parse(JSON.stringify(rowOb));
    oldcakeitem = JSON.parse(JSON.stringify(rowOb));

    console.log(cake_item);
    console.log(oldcakeitem);

    textWeight.value = cake_item.weight;
    textName.value = cake_item.name;
    textPrice.value = cake_item.price;
    //textDiscount.value = cake_item.discount;
    //textNote.value = cake_item.note;

    //refill image
    if (cake_item.cake_photo == null) {
        imgCakePhoto.src = "resources/images/bg26.jpg";
        textCakePhoto.value = "";
    } else {
        imgCakePhoto.src = atob(cake_item.cake_photo);
        textCakePhoto.value = cake_item.cake_photo_name;
    }

    //selectEmployeeStatus
    fillDataIntoSelect(selectCakecategory, 'Select Category', categories, 'name',
        cake_item.cake_category_id.name);

    fillDataIntoSelect(selectCaketype, 'Select cake type', caketypes, 'name',
        cake_item.cake_type_id.name);

    fillDataIntoSelect(selectWeightType, 'Select weight type', weighttypes, 'name',
        cake_item.weight_type_id.name);

    fillDataIntoSelect(selectCakeitemStatus, 'Select status', cakeitemstatuses, 'name',
        cake_item.cakeitemstatus_id.name);

    refreshInnerIngFormAndTable();

    // set valid color for element
    textWeight.style.border = "2px solid green";
    textName.style.border = "2px solid green";
    textPrice.style.border = "2px solid green";
    //textDiscount.style.border = "2px solid green";

    // if (cake_item.note == null)
    //     textNote.value = cake_item.note;
    // else textNote.value = "";

    textCakePhoto.style.border = "2px solid green";
    selectCakecategory.style.border = "2px solid green";
    selectCaketype.style.border = "2px solid green";
    selectWeightType.style.border = "2px solid green";
    selectCakeitemStatus.style.border = "2px solid green";

    // add button disable
    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateCakeItem.disabled = "";
        $("#buttonUpdateCakeItem").css("cursor", "pointer");
    } else {
        buttonUpdateCakeItem.disabled = "disabled";
        $("#buttonUpdateCakeItem").css("cursor", "not-allowed");
    }

    buttonAddCakeItem.disabled = "disabled";
    $("#buttonAddCakeItem").css("cursor", "not-allowed");
}


//define method for check updates
const checkUpdate = () => {
    let updates = "";

    if (cake_item.cake_category_id.name != oldcakeitem.cake_category_id.name) {
        updates = updates + "Category is change \n";
    }

    if (cake_item.cake_type_id.name != oldcakeitem.cake_type_id.name) {
        updates = updates + "Cake type is change \n";
    }

    if (cake_item.weight != oldcakeitem.weight) {
        updates = updates + "Weight is change \n";
    }

    if (cake_item.weight_type_id.name != oldcakeitem.weight_type_id.name) {
        updates = updates + "Weight type is change \n";
    }

    if (cake_item.name != oldcakeitem.name) {
        updates = updates + "Cake item name is change \n";
    }

    if (cake_item.cakeItemHasIngredientList.length != oldcakeitem.cakeItemHasIngredientList.length) {
        updates = updates + "Order ingredient change \n";
    } else {
        let extIngCount = 0;
        for (const newOrderIng of cake_item.cakeItemHasIngredientList) {
            for (const oldOrderIng of oldcakeitem.cakeItemHasIngredientList) {
                if (newOrderIng.ingredient_id.id == oldOrderIng.ingredient_id.id) {
                    extIngCount = extIngCount + 1;
                }
            }
        }

        if (extIngCount != cake_item.cakeItemHasIngredientList.length) {
            updates = updates + "Order ingredient change \n";
        }
    }

    if (cake_item.price != oldcakeitem.price) {
        updates = updates + "Price is change \n";
    }

    // if (cake_item.discount != oldcakeitem.discount) {
    //     updates = updates + "Discount is change \n";
    // }

    if (cake_item.cake_photo != oldcakeitem.cake_photo) {
        updates = updates + "Photo is change \n";
    }

    // if (cake_item.note != oldcakeitem.note) {
    //     updates = updates + "Note is change \n";
    // }

    if (cake_item.cakeitemstatus_id.name != oldcakeitem.cakeitemstatus_id.name) {
        updates = updates + "Cake item Status is change \n";
    }

    return updates;
}

//define function for customer update
const buttonCakeitemUpdate = () => {
    console.log("Update button");
    console.log(cake_item);
    console.log(oldcakeitem);
    //check form error
    let errors = checkError();
    if (errors == "") {
        //check form update
        let updates = checkUpdate();
        if (updates != "") {
            // cell put services
            let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
            if (userConfirm) {
                let updateServicesResponces = ajaxRequestBody("/cakeitem", "PUT", cake_item);
                if (updateServicesResponces == 'OK') {
                    alert('Update Sucessfully...! \n');
                    //need to refresh table and form
                    refreshCakeitemTable();
                    formCakeitem.reset();
                    refreshCakeitemForm();
                    //need to hide modal
                    $('#modalCakeitemAddForm').modal('hide');
                } else {
                    alert('Update Not completed...! Have some errors \n' + updateServicesResponces);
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
const printCakeitem = (ob, rowInd) => {

    //need to get full object
    const cakePrint = ob;

    for (let i = 0; i < tableCakeitem.children[1].children.length; i++) {
        tableCakeitem.children[1].children[i].style.backgroundColor = 'white';
    }

    tableCakeitem.children[1].children[rowInd].style.backgroundColor = '#ffef96';

    tdCode.innerText = cakePrint.code;
    tdName.innerText = cakePrint.name;
    tdPrice.innerText = "Rs." + cakePrint.price;
    //tdPhoto.innerText = cakePrint.cake_photo;
    tdStatus.innerText = cakePrint.cakeitemstatus_id.name;

    $('#modalPrintCake').modal('show');
}

const printCakeTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Cake</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Cake Detail</h2>' +
        printCakeTable.outerHTML
    );

    // This is a time interval - anith paththa open wela mili second 1000k giyata passe thamai
    // function eka athula execute wenne
    // time out handler function eka run wenne mili second gana giyata passe
    setInterval(
        function () {
            newTab.print();
        }, 1000
    )

    //need to refresh table and form
    refreshCakeitemTable();

    //need to hide modal
    $('#modalPrintCake').modal('hide');
}

//define function for generate item name
const generateCakeItemName = () => {

    if (selectCakecategory.value != "" && selectCaketype.value != "" && textWeight.value != "" &&
        selectWeightType.value != "") {

        textName.value = JSON.parse(selectCakecategory.value).name + " " + JSON.parse(selectCaketype.value).name + " " + textWeight.value + " " + JSON.parse(selectWeightType.value).name;
        cake_item.name = textName.value;
        textName.style.border = "2px solid green";
    }

}

//category form refresh
const refreshCategoryForm = () => {
    category = new Object();
    oldcategory = null;

    textCategoryName.value = "";
    textCategoryName.style.border = '1px solid #dee2e6';
}

//create function for submit category form
const buttonCategoryAdd = () => {
    console.log("Submit category form");

    if (category.name != null) {
        let userConfirm = confirm("Are you sure to add " + category.name + " Category value...?");
        if (userConfirm) {
            let postResponce = ajaxRequestBody("/cakecategory", "POST", category);  //post eken eka object ekak save unama aluth record ekak enawa
            if (postResponce == "OK") {
                alert("Save successfully...!");

                //passe find all eken okkoma apahu ganna gaththa, nawatha refill kala category drop down eka
                // refill wena gaman category value eka automatically select karagaththa
                categories = ajaxGetRequest("/cakecategory/findall");
                fillDataIntoSelect(selectCakecategory, 'Select Category',
                    categories, 'name', textCategoryName.value);
                selectCakecategory.style.border = '2px solid green';   // dan value ekak thiyana nisa category eka color kara gaththa
                cake_item.cake_category_id = JSON.parse(selectCakecategory.value);  // a value eka bind kala
                refreshCategoryForm();    /// and then category form eka refresh kala

                $("#collapseExample").collapse('hide');
            } else {
                alert("Save not successfully...! has some error \n" + postResponce);
            }
        }
    } else {
        alert("Please enter category name...!")
    }
}
//
// //cake type form refresh
// const refreshCakeTypeForm = () => {
//     caketype = {};
//     oldcaketype = null;
//
//     textCakeTypeName.value = "";
//     textCakeTypeName.style.border = '1px solid #dee2e6';
// }
//
// //create function for submit category form
// const buttonCakeTypeAdd = () => {
//     console.log("Submit cake type form");
//
//     if (caketype.name != null) {
//         let userConfirm = confirm("Are you sure to add " + caketype.name + " Type...?");
//         if (userConfirm) {
//             let postResponce = ajaxRequestBody("/caketype" , "POST", caketype);  //post eken eka object ekak save unama aluth record ekak enawa
//             if (postResponce == "OK") {
//                 alert ("Save successfully...!");
//
//                 //passe find all eken okkoma apahu ganna gaththa, nawatha refill kala category drop down eka
//                 // refill wena gaman category value eka automatically select karagaththa
//                 caketypes = ajaxGetRequest("/caketype/findall");
//                 fillDataIntoSelect(selectCaketype, 'Select cake type',
//                     caketypes, 'name', textCakeTypeName.value);
//                 selectCaketype.style.border = '2px solid green';   // dan value ekak thiyana nisa category eka color kara gaththa
//                 cake_item.cake_type_id = JSON.parse(selectCaketype.value);  // a value eka bind kala
//                 refreshCakeTypeForm();    /// and then category form eka refresh kala
//
//             } else {
//                 alert("Save not successfully...! has some error \n" + postResponce);
//             }
//         }
//     } else {
//         alert("Please enter cake type...!")
//     }
// }

const buttonClearImg = () => {
    if (cake_item.cake_photo != null) {
        const userConfirm = confirm("Are you sure to reset Cake photo...?");
        if (userConfirm) {
            cake_item.cake_photo = null;
            fileCakePhoto.files = null;
            imgCakePhoto.src = "resources/images/bg26.jpg";
            textCakePhoto.value = "";
        }
    } else {
        cake_item.cake_photo = null;
        imgCakePhoto.src = "resources/images/bg26.jpg";
    }

}

// const calculateTotal = () => {
//
//
//     let service_chg = textSchage.value;
//
//     if (new RegExp('^[0-9][0-9]{0,3}$').test(service_chg)) {
//         textTotal.value = parseFloat(textPrice.value) + parseFloat(textPrice.value * (service_chg / 100)).toFixed(2);
//         cake_item.total_price = textTotal.value;
//         textTotal.style.border = "2px solid green";
//
//     }
// }
const calculateServiceChg = () => {

         textSchage.value = parseFloat(textPrice.value) - parseFloat(textPrice.value * (10 / 100)).toFixed(2);
         cake_item.service_chg = textSchage.value;
         textSchage.style.border = "2px solid green";

}
// const calculateTotal = () => {
//     let service_chg = textSchage.value;
//     if (/^[0-9]{1,4}$/.test(service_chg)) {
//         let price = parseFloat(textPrice.value);
//         let serviceCharge = price * (parseFloat(service_chg) / 100);
//         let total = price + serviceCharge;
//
//         textTotal.value = total.toFixed(2); // Show 2 decimal places
//         cake_item.total_price = total;
//         textTotal.style.border = "2px solid green";
//     }
// }


// const calculateCorderTotalAmount = () => {
//
//     let discount = textDiscount.value;
//
//     if(new RegExp('^[0-9][0-9]{0,3}$').test(discount)) {
//         corder.textTotalAmount.value = parseFloat(textPrice.value) - parseFloat(textPrice.value * (discount/100)).toFixed(2);
//         cake_item.price = corder.textTotalAmount.value;
//         corder.textTotalAmount.style.border = "2px solid green";
//
//     }
// }