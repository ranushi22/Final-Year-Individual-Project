//browser load event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/IRN");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshIngredientRNTable();

    //call form refresh function
    refreshIngredientRNForm();

    //call form refresh function
    refreshSupplierform();

});

//create function for refresh table record

const refreshIngredientRNTable = () => {
    //create array for store employee data list

    ingredientrns = ajaxGetRequest("/ingredinetrn/findall")

    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getSupplierName, datatype: 'function'},
        {property: 'supplier_bill_no', datatype: 'string'},
        {property: getPordercode, datatype: 'function'},
        {property: 'receive_date', datatype: 'string'},
        {property: 'net_amount', datatype: 'string'},
        {property: getIngredientRNStatus, datatype: 'function'}
    ];

    fillDataIntoTablewithprint(tableIngredientRN, ingredientrns, displayProperty, PrintIngredientRN, true, userPrivilege);

    //disable delete button
    ingredientrns.forEach((element, index) => {
        if (element.ingredientreceivenote_status_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableIngredientRN.children[1].children[index].children[7].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableIngredientRN').dataTable();
}

const getSupplierName = (ob) => {
    return ob.supplier_id.name;
}
const getPordercode = (ob) => {

    if (ob.purchase_order_id == null) {
        return "";
    } else {
        return ob.purchase_order_id.code;
    }
}

const getIngredientRNStatus = (rowOb) => {
    if (rowOb.ingredientreceivenote_status_id.name == 'Received') {
        return '<p class="received-status">' + rowOb.ingredientreceivenote_status_id.name + '</p>';
    }
    if (rowOb.ingredientreceivenote_status_id.name == 'Completed') {
        return '<p class="completed-status">' + rowOb.ingredientreceivenote_status_id.name + '</p>';
    }
}

const refreshIngredientRNForm = () => {

    ingredientrn = {};
    oldingredientrn = null;

    ingredientrn.ingredientReceiveNoteHasIngredientList = [];

    ingredientRNStatuses = ajaxGetRequest("/ingredientrnstatus/findall");
    fillDataIntoSelect(selectIngredientRNStatus, "Select Status", ingredientRNStatuses, "name", 'Received');
    ingredientrn.ingredientreceivenote_status_id = JSON.parse(selectIngredientRNStatus.value);

    supplier = ajaxGetRequest("/supplier/listbyactive");
    fillDataIntoSelect(selectSupplier, "Select Supplier", supplier, 'name');

    porder = ajaxGetRequest("/porder/requestedlist");
    fillDataIntoSelect(selectPorderCode, "Select Porder", porder, 'code');

    ingredients = ajaxGetRequest("/ingredient/listbyavailable");
    fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");

    //set min date and max date
    let currentDate = new Date();
    let minDate = new Date();

    let maxMonth = currentDate.getMonth() + 1;
    if (maxMonth < 10) {
        maxMonth = '0' + maxMonth;
    }

    let maxDay = currentDate.getDate();
    if (maxDay < 10) {
        maxDay = '0' + maxDay;
    }

    dateRequiredate.max = currentDate.getFullYear() + '-' + maxMonth + '-' + maxDay;

    minDate.setDate(minDate.getDate() - 30);

    let minMonth = minDate.getMonth() + 1;
    if (minMonth < 10) {
        minMonth = '0' + minMonth;
    }

    let minDay = minDate.getDate();
    if (minDay < 10) {
        minDay = '0' + minDay;
    }

    dateRequiredate.min = minDate.getFullYear() + '-' + minMonth + '-' + minDay;


    //need to set default color
    selectSupplier.style.border = '1px solid #dee2e6';
    textsupplierbillno.style.border = '1px solid #dee2e6';
    selectPorderCode.style.border = '1px solid #dee2e6';
    dateRequiredate.style.border = '1px solid #dee2e6';
    textTotalAmount.style.border = '1px solid #dee2e6';
    textDiscount.style.border = '1px solid #dee2e6';
    textNetAmount.style.border = '1px solid #dee2e6';
    //textNote.style.border = '1px solid #dee2e6';
    selectIngredientRNStatus.style.border = '2px solid green';

    //call refresh inner table
    refreshInnerIngFormAndTable();

}

//define function for refresh inner form and table
const refreshInnerIngFormAndTable = () => {

    // refresh inner form
    irningredient = {};
    oldirningredient = null;
    irningredient.ingredients = new Array();

    // ingredients = ajaxGetRequest("/ingredient/listbyavailable");
    // fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");

    if (selectPorderCode.value != null) {
        //porderingredient = ajaxGetRequest("/ingredient/byporder/" + selectPorderCode.id);
        //fillDataIntoSelect(selectIngredient, "Select Ingredient", porderingredient, "name");
        generateIngredientList();
    } else {
        ingredients = ajaxGetRequest("/ingredient/listbyavailable");
        fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");

    }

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
    fillDataIntoInnerTable(tablePOrderIng, ingredientrn.ingredientReceiveNoteHasIngredientList, columns, deleteInnerIng, true);

    let totalAmount = 0.00;
    ingredientrn.ingredientReceiveNoteHasIngredientList.forEach(element => {
        totalAmount = parseFloat(totalAmount) + parseFloat(element.line_price);
    });

    textTotalAmount.value = parseFloat(totalAmount).toFixed(2);

    if (totalAmount == 0.00) {
        ingredientrn.total_amount = null;
        textTotalAmount.style.border = "1px solid #dee2e6";
    } else {
        textTotalAmount.style.border = "2px solid green";
        ingredientrn.total_amount = textTotalAmount.value;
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
        ingredientrn.ingredientReceiveNoteHasIngredientList.splice(rowind, 1);
        alert("Delete Successfully..!")
        refreshInnerIngFormAndTable();

    }
}

const checkAvailability = () => {

    let selectedIng = JSON.parse(selectIngredient.value);

    let extind = ingredientrn.ingredientReceiveNoteHasIngredientList.map(irning => irning.ingredient_id.id).indexOf(selectedIng.id);
    if (extind != -1) {
        alert("Selected Ingredient Allready exist..!");
        ingredients = ajaxGetRequest("/ingredient/findall");
        fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");
        selectIngredient.style.border = "1px solid #dee2e6";
        irningredient.ingredient_id = null;
    } else {
        textUnitPrice.value = parseFloat(selectedIng.unit_price).toFixed(2);
        textUnitPrice.style.border = "2px solid green";
        irningredient.unit_price = textUnitPrice.value;
        // textUnitPrice.disabled = "";
    }
}

const calculateLinePrice = () => {

    //textquantity ,
    if (new RegExp("^[1-9][0-9]{0,5}$").test(textquantity.value)) {
        textLinePrice.value = (parseFloat(textquantity.value) * parseFloat(textUnitPrice.value)).toFixed(2);
        textLinePrice.style.border = "2px solid green";
        textquantity.style.border = "2px solid green";
        irningredient.quantity = textquantity.value;
        irningredient.line_price = textLinePrice.value;
        buttonInnerIngAdd.disabled = "";

    } else {
        buttonInnerIngAdd.disabled = "disabled";
        textquantity.style.border = "2px solid red";
        textLinePrice.value = "";
        irningredient.quantity = null;
        irningredient.line_price = null;
    }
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
            ingredientrn.ingredientReceiveNoteHasIngredientList.push(irningredient);
            refreshInnerIngFormAndTable();

        }
    } else {
        alert("Save not successfully...! has some error \n" + errors);
    }

}
const checkInnerFormError = () => {
    let errors = "";

    if (irningredient.ingredient_id == null) {
        errors = errors + "Please Select Ingredient...! \n";

    }

    // if (irningredient.unit_price == null) {
    //     errors = errors + "Please Enter Unit Price...! \n";
    //
    // }

    if (irningredient.quantity == null) {
        errors = errors + "Please Enter Quantity...! \n";

    }

    if (irningredient.line_price == null) {
        errors = errors + "Please Enter Line Price...! \n";

    }

    return errors;

}

// //delete ingredient receive note record
// const deleteIngredientRN = (rowOb,rowInd) => {
//     const ingredientRNConfirm = confirm('Are you sure to delete following ingredient receive note \n' + rowOb.name);
//     if(ingredientRNConfirm) {
//         //delete service
//         let serverResponce = ajaxGetRequest("/ingredientrn" , "DELETE", rowOb);
//         if (serverResponce == "OK") {
//             alert('Delete Successfully...! \n');
//             //need to refresh table and form
//             refreshIngredientRNTable();
//             formIngredientRN.reset();
//             refreshIngredientRNForm();
//             //need to hide modal
//             $('#modalIngredientRNAddForm').modal('hide');
//         } else {
//             alert ('Delete Not Successfully...! Have some errors \n' + serverResponce);
//         }
//     }
// }

//create function for check form error
const checkError = () => {

    let errors = "";

    if (ingredientrn.supplier_id.name == null) {
        errors = errors + 'Please select supplier...! \n';
    }

    if (ingredientrn.receive_date == null) {
        errors = errors + 'Please enter receive date...! \n';
    }

    if (ingredientrn.total_amount == null) {
        errors = errors + 'Please enter total amount...! \n';
    }

    if (ingredientrn.net_amount == null) {
        errors = errors + 'Please enter net amount...! \n';
    }

    if (ingredientrn.ingredientreceivenote_status_id.name == null) {
        errors = errors + 'Please select IRN status...! \n';
    }

    if (ingredientrn.ingredientReceiveNoteHasIngredientList.length == 0) {
        errors = errors + 'Please add order ingredients...! \n';
    }

    return errors;
}

//create function for add button
const buttonIngredientRNAdd = () => {
    console.log("Submit");
    console.log(ingredientrn);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following irn...? \n '
            + '\n Supplier Name is : ' + ingredientrn.supplier_id.name
            + '\n Supplier Billno is : ' + ingredientrn.supplier_bill_no
            + '\n Receive date is : ' + ingredientrn.receive_date
            + '\n Total Amount is : ' + ingredientrn.total_amount
            + '\n Discount is : ' + ingredientrn.discount
            + '\n Net Amount is : ' + ingredientrn.net_amount
            + '\n IRN Status is : ' + ingredientrn.ingredientreceivenote_status_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/ingredientrn", "POST", ingredientrn);

            // 4. check back end responce
            if (ServerResponce == 'OK') {
                //  if (new RegExp('^[0-9]{8}$').test(ServerResponce)){
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshIngredientRNTable();
                formIngredientRN.reset();
                refreshIngredientRNForm();
                //need to hide modal
                $('#modalIngredientRNAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

// const refillIngredientRNForm = (rowOb, rowInd) => {
//     $('#modalIngredientRNAddForm').modal('hide');
//
//     ingredientrn = JSON.parse(JSON.stringify(rowOb));
//     oldingredientrn = JSON.parse(JSON.stringify(rowOb));
//
//     console.log(ingredientrn);
//     console.log(oldingredientrn);
//
//     textsupplierbillno.value = ingredientrn.supplier_bill_no;
//     dateRequiredate.value = ingredientrn.receive_date;
//     textTotalAmount.value = ingredientrn.total_amount;
//     textDiscount.value = ingredientrn.discount;
//     textNetAmount.value = ingredientrn.net_amount;
//
//     fillDataIntoSelect(selectPorderCode, "Select Porder", porder, 'code',
//         ingredientrn.purchase_order_id.code);
//
//     //selectIngredient Receive Note status
//     fillDataIntoSelect(selectIngredientRNStatus, 'Select Status', ingredientRNStatuses, 'name',
//             ingredientrn.ingredientreceivenote_status_id.name);
//
//     // Add button disable
//
//     // update true nam button eka unable wenna one
//     // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
//     if (userPrivilege.update) {
//         buttonUpdate.disabled = "";
//         $("#buttonUpdate").css("cursor", "pointer");
//     } else {
//         buttonUpdate.disabled = "disabled";
//         $("#buttonUpdate").css("cursor", "not-allowed");
//     }
//
//     buttonAdd.disabled = "disabled";
//     $("#buttonAdd").css("cursor", "not-allowed");
// }

//define method for check updates
// const checkUpdate = () => {
//     let updates = "";
//
//     if (ingredientrn.supplier_bill_no != oldingredientrn.supplier_bill_no){
//         updates = updates + "Supplier bill no is change \n";
//     }
//
//     if (ingredientrn.purchase_order_id.code != oldingredientrn.purchase_order_id.code) {
//         updates = updates + "Porder is change \n";
//     }
//
//     if (ingredientrn.receive_date != oldingredientrn.receive_date){
//         updates = updates + "Receive date is change \n";
//     }
//
//     if (ingredientrn.total_amount != oldingredientrn.total_amount){
//         updates = updates + "Total Amount is change \n";
//     }
//
//     if (ingredientrn.discount != oldingredientrn.discount){
//         updates = updates + "Discount is change \n";
//     }
//
//     if (ingredientrn.net_amount != oldingredientrn.net_amount){
//         updates = updates + "Net Amount is change \n";
//     }
//
//     if (ingredientrn.ingredientreceivenote_status_id.name != oldingredientrn.ingredientreceivenote_status_id.name) {
//         updates = updates + "Status is change \n";
//     }
//
//     return updates;
// }
//define function for supplier payment update
// const buttonIngredientRNUpdate = () => {
//     console.log("Update button");
//     console.log(ingredientrn);
//     console.log(oldingredientrn);
//     //check form error
//     let errors = checkError();
//     if (errors == "") {
//         //check form update
//         let updates = checkUpdate();
//         if (updates != "") {
//             // cell put services
//             let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
//             if (userConfirm) {
//                 let updateServicesResponces = ajaxRequestBody("/ingredientrn" , "PUT" , ingredientrn);
//                 if (updateServicesResponces == 'OK') {
//                     alert('Update Sucessfully...! \n');
//                     //need to refresh table and form
//                     refreshIngredientRNTable();
//                     formIngredientRN.reset();
//                     refillIngredientRNForm();
//                     //need to hide modal
//                     $('#modalIngredientRNAddForm').modal('hide');
//                 } else {
//                     alert('Update Not completed...! Have some errors \n' + updateServicesResponces);
//                 }
//             }
//         } else {
//             alert("Nothing to update...!");
//         }
//         //cell put services
//
//     } else {
//         alert("form has following errors \n" + errors)
//     }
//
//     //check form update
//
//     //cell put services
// }

//create print function
const PrintIngredientRN = (ob, rowInd) => {

    //need to get full object
    const spaymentPrint = ob;

    //tableCustomer.children[1],children[rowInd].style.backgroundColor = 'red';

}

const getPorderCode = () => {
    console.log('function2')

    let selectSu = JSON.parse(selectSupplier.value);

    pordersupplier = ajaxGetRequest("/porder/listbysupplier/" + selectSu.id);
    fillDataIntoSelect(selectPorderCode, "Select porder", pordersupplier, "code")
}

const generateTotalAmount = () => {
    console.log(selectPorderCode.value);
    console.log(JSON.parse(selectPorderCode.value));

    textTotalAmount.value = JSON.parse(selectPorderCode.value).total_amount; //set value
    ingredientrn.total_amount = textTotalAmount.value;  // bind value
    textTotalAmount.style.border = "2px solid green";
}


// let selectPorder = document.getElementById("selectPorderCode");
//
// if (selectPorder.value != null) {
//     selectPorder.addEventListener("change", () => {
//         let selectPorder = JSON.parse(selectPorderCode.value);
//
//         porderingredient = ajaxGetRequest("/ingredient/byporder/" + selectPorder.id, "GET");
//         fillDataIntoSelect(selectIngredient, "Select Ingredient", porderingredient, "name");
//     })
// }


const generateIngredientList = () => {
    console.log('Generating ingredient list');

    const value = selectPorderCode.value;

    if (value && value.trim() !== "") {
        try {
            const selectPorder = JSON.parse(value);

            if (selectPorder && selectPorder.id) {
                const porderingredient = ajaxGetRequest("/ingredient/byporder/" + selectPorder.id);
                fillDataIntoSelect(selectIngredient, "Select Ingredient", porderingredient, "name");
            } else {
                console.warn("Parsed object is missing 'id':", selectPorder);
            }
        } catch (e) {
            console.error("Failed to parse selectPorderCode.value:", value, e);
        }
    } else {
        console.warn("selectPorderCode.value is empty, loading default ingredients");
        const ingredients = ajaxGetRequest("/ingredient/listbyavailable");
        fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");
    }
};


// const calculateNetAmount = () => {
//
//     //textquantity ,
//     if (new RegExp("^[1-9][0-9]{0,5}$").test(textDiscount.value)) {
//         textNetAmount.value = parseFloat((parseFloat(textTotalAmount.value) - parseFloat(textTotalAmount.value * (textDiscount/100)))).toFixed(2);
//         textNetAmount.style.border = "2px solid green";
//         textDiscount.style.border = "2px solid green";
//         ingredientrn.discount = textDiscount.value;
//         ingredientrn.net_amount = textNetAmount.value;
//         buttonIngredientRNAdd.disabled = "";
//
//     } else {
//         buttonIngredientRNAdd.disabled = "disabled";
//         textDiscount.style.border = "2px solid red";
//         textNetAmount.value = "";
//         ingredientrn.discount = null;
//         ingredientrn.net_amount = null;
//     }
// }


const calculateNetAmount = () => {


    let discount = textDiscount.value;

    if (new RegExp('^[0-9][0-9]{0,3}$').test(discount)) {
        textNetAmount.value = parseFloat(textTotalAmount.value) - parseFloat(textTotalAmount.value * (discount / 100)).toFixed(2);
        ingredientrn.net_amount = textNetAmount.value;
        textNetAmount.style.border = "2px solid green";

    }
}

const refreshSupplierform = () => {

    //reset supply form - static element only
    formSupplier.reset();

    //create new object
    supplier = new Object();

    supplierstatuses = ajaxGetRequest("/supplierstatus/findall");
    supplier.supplierstatus_id = supplierstatuses[0];

    //need to set default color
    textName.style.border = '1px solid #dee2e6';
    textMobile.style.border = '1px solid #dee2e6';
    textEmail.style.border = '1px solid #dee2e6';
    textAddress.style.border = '1px solid #dee2e6';

}

const checkSupplierFormError = () => {

    let errors = "";
    if (supplier.name == null) {
        errors = errors + "Please enter name...! \n";
    }
    if (supplier.mobile == null) {
        errors = errors + "Please enter mobile...! \n";
    }
    if (supplier.email == null) {
        errors = errors + "Please enter email...! \n";
    }
    if (supplier.address == null) {
        errors = errors + "Please enter address...! \n";
    }

    return errors;
}

//Supplier form submit
const buttonSubmitSupplier = () => {
    console.log("submit");
    console.log(supplier);

    //1. need to check form errors --> checkError();
    let formErrors = checkSupplierFormError()
    if (formErrors == "") {
        //alert('No errors');
        //2. need to get user confirmation
        let userConfirm = window.confirm('Are you sure to add following supplier...? \n '
            + '\n Name is : ' + supplier.name
            + '\n Mobile is : ' + supplier.mobile
            + '\n Email is : ' + supplier.email
            + '\n Address is : ' + supplier.address
        );

        if (userConfirm) {
            //3.pass data into back end
            let ServerResponce = ajaxRequestBody("/supplier", "POST", supplier);

            //4. check back end responce
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshSupplierform();
                formSupplier.reset();
                refreshIngredientRNTable();
                formIngredientRN.reset();
                refreshIngredientRNForm();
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

