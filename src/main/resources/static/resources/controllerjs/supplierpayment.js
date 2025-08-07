window.addEventListener("load", () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Supplier Payment");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call refresh supplier table
    refreshSPaymentTable();

    //call refresh supplier form
    refreshSPaymentForm();
});

const refreshSPaymentTable = () => {
    //create array for store employee data list

    spayments = ajaxGetRequest("/spayment/findall")

    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getIRNSupplier, datatype: 'function'},
        {property: 'net_amount', datatype: 'string'},
        {property: 'paid_amount', datatype: 'string'},
        {property: 'balance_amount', datatype: 'string'},
        {property: getSPaymentStatus, datatype: 'function'}];

    //call fill data into table function
    fillDataIntoTablewithprint(tableSPayment, spayments, displayProperty, printSPayment, true, userPrivilege);

    //disable delete button
    spayments.forEach((element, index) => {
        if (element.supplierpayment_status_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableSPayment.children[1].children[index].children[8].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableSPayment').dataTable();
}

const getIRNSupplier = (ob) => {
    return ob.ingredient_receive_note_id.code + "-" + ob.ingredient_receive_note_id.supplier_id.name;

}

const getSPaymentStatus = (rowOb) => {
    if (rowOb.supplierpayment_status_id.name == 'Completed') {
        return '<p class="completed-status">' + rowOb.supplierpayment_status_id.name + '</p>';

    }
}

//create function for refresh supplier payment form
const refreshSPaymentForm = () => {
    spayment = {};
    oldspayment = null;

    //irn list without payment
    irnlistWithoutSpayment = ajaxGetRequest("/irn/listwithoutpayment");
    fillDataIntoSelectTwo(selectIRN, 'Select IRN', irnlistWithoutSpayment, 'code', 'supplier_id.name');

    spaymentstatuses = ajaxGetRequest("/spaymentstatus/findall");
    fillDataIntoSelect(selectSPaymentStatus, 'Select status', spaymentstatuses, 'name', 'Completed');
    spayment.supplierpayment_status_id = JSON.parse(selectSPaymentStatus.value)
    selectSPaymentStatus.disabled = true;

    //need to set default color

    selectIRN.style.border = '1px solid #dee2e6';
    textNetAmount.style.border = '1px solid #dee2e6';
    textPaidAmount.style.border = '1px solid #dee2e6';
    selectPaidMethod.style.border = '1px solid #dee2e6';
    textBalanceAmount.style.border = '1px solid #dee2e6';
    selectSPaymentStatus.style.border = '2px solid green';

}

// //delete cpayment record
// const deleteSPayment = (rowOb , rowInd) => {
//     const spaymentConfirm = confirm('Are you sure to delete following payment \n' + rowOb.name);
//     if (spaymentConfirm) {
//         //delete service
//         let serverResponce = ajaxRequestBody("/spayment" , "DELETE"  , rowOb);
//         if (serverResponce == "OK") {
//             alert('Delete Sucessfully...! \n');
//             //need to refresh table and form
//             refreshSPaymentTable();
//             formSPayment.reset();
//             refreshSPaymentForm();
//             //need to hide modal
//             $('#modalSPaymentAddForm').modal('hide');
//         } else {
//             alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
//         }
//     }
//
//
// }
//create function for check form error
const checkError = () => {

    let errors = "";

    if (spayment.ingredient_receive_note_id.code == null) {
        errors = errors + 'Please select IRN...! \n';
    }

    if (spayment.net_amount == null) {
        errors = errors + 'Please enter total amount...! \n';
    }

    if (spayment.paid_amount == null) {
        errors = errors + 'Please enter paid amount...! \n';
    }

    if (spayment.paid_method == null) {
        errors = errors + 'Please select paid method...! \n';
    }

    if (spayment.balance_amount == null) {
        errors = errors + 'Please enter balance amount...! \n';
    }

    if (spayment.supplierpayment_status_id == null) {
        errors = errors + 'Please select supplier payment status...! \n';
    }

    return errors;
}

//create function for add button
const buttonSPaymentAdd = () => {
    console.log("Submit");
    console.log(spayment);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following payment...? \n '
            + '\n IRN is : ' + spayment.ingredient_receive_note_id.code
            + '\n Net Amount is : ' + spayment.net_amount
            + '\n Paid Amount is : ' + spayment.paid_amount
            + '\n Balance Amount is : ' + spayment.balance_amount
            + '\n Payment Status is : ' + spayment.supplierpayment_status_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/spayment", "POST", spayment);

            // 4. check back end responce
            //if (serverResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshSPaymentTable();
                formSPayment.reset();
                refreshSPaymentForm();
                //need to hide modal
                $('#modalSPaymentAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
// const refillSPaymentForm = (rowOb, rowInd) =>{
//     $('#modalSPaymentAddForm').modal('show');
//
//     spayment = JSON.parse(JSON.stringify(rowOb));
//     oldspayment = JSON.parse(JSON.stringify(rowOb));
//
//     console.log(spayment);
//     console.log(oldspayment);
//
//     textTotalAmount.value = cpayment.total_amount;
//     textPaidAmount.value = cpayment.paid_amount;
//     selectPaidMethod.value = cpayment.paid_method;
//     textBalanceAmount.value = cpayment.balance_amount;
//
//     fillDataIntoSelect(selectSupplier, "Select Supplier", supplier, 'name',
//         spayment.supllier_id.name);
//
//     fillDataIntoSelect(selectIRNCode, "Select IRN", ingredientrn, 'name',
//         spayment.ingredient_receive_note_id.code);
//
//     //selectEmployeeStatus
//     fillDataIntoSelect(selectSPaymentStatus, 'Select status', spaymentstatuses, 'name',
//         spayment.supplierpayment_status_id.name);
//
//
//     //set valid color for element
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
//     if (spayment.supplier_id.name != oldspayment.supplier_id.name) {
//         updates = updates + "Supplier is change \n";
//     }
//
//     if (spayment.ingredient_receive_note_id.code != oldspayment.ingredient_receive_note_id.code) {
//         updates = updates + "IRN is change \n";
//     }
//
//     if (spayment.total_amount != oldspayment.total_amount) {
//         updates = updates + "Total Amount is change \n";
//     }
//
//     if (spayment.pre_balance != oldspayment.pre_balance) {
//         updates = updates + "Pre Balance is change \n";
//     }
//
//     if (spayment.paid_amount != oldspayment.paid_amount) {
//         updates = updates + "Paid Amount is change \n";
//     }
//
//     if (spayment.paid_method != oldspayment.paid_method) {
//         updates = updates + "Paid Method is change \n";
//     }
//
//     if (spayment.balance_amount != oldspayment.balance_amount) {
//         updates = updates + "Balance amount is change \n";
//     }
//
//     if (spayment.supplierpayment_status_id.name != oldspayment.supplierpayment_status_id.name) {
//         updates = updates + "Payment Status is change \n";
//     }
//
//     return updates;
// }

//define function for supplier payment update
// const buttonSPaymentUpdate = () => {
//     console.log("Update button");
//     console.log(spayment);
//     console.log(oldspayment);
//     //check form error
//     let errors = checkError();
//     if (errors == "") {
//         //check form update
//         let updates = checkUpdate();
//         if (updates != "") {
//             // cell put services
//             let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
//             if (userConfirm) {
//                 let updateServicesResponces = ajaxRequestBody("/spayment" , "PUT" , spayment);
//                 if (updateServicesResponces == 'OK') {
//                     alert('Update Sucessfully...! \n');
//                     //need to refresh table and form
//                     refreshSPaymentTable();
//                     formSPayment.reset();
//                     refreshSPaymentForm();
//                     //need to hide modal
//                     $('#modalSPaymentAddForm').modal('hide');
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
const printSPayment = (ob, rowInd) => {

    //need to get full object
    const spaymentPrint = ob;

    //tableCustomer.children[1],children[rowInd].style.backgroundColor = 'red';

}

const generateNetAmount = () => {
    console.log(selectIRN.value);
    console.log(JSON.parse(selectIRN.value));

    textNetAmount.value = JSON.parse(selectIRN.value).net_amount; //set value
    spayment.net_amount = textNetAmount.value;  // bind value
    textNetAmount.style.border = "2px solid green";
}

const calculateBalanceAmount = () => {


    //textquantity ,
    if (new RegExp("^[1-9][0-9]{0,5}$").test(textPaidAmount.value) && parseFloat(textNetAmount.value) <= parseFloat(textPaidAmount.value)) {
        textBalanceAmount.value = (parseFloat(textPaidAmount.value) - parseFloat(textNetAmount.value)).toFixed(2);
        textBalanceAmount.style.border = "2px solid green";
        textPaidAmount.style.border = "2px solid green";
        spayment.paid_amount = textPaidAmount.value;
        spayment.balance_amount = textBalanceAmount.value;
        buttonSPaymentAdd.disabled = "";

    } else {
        buttonSPaymentAdd.disabled = "disabled";
        textPaidAmount.style.border = "2px solid red";
        textBalanceAmount.value = "";
        spayment.paid_amount = null;
        spayment.balance_amount = null;
    }
}

const generatePaidAmount = () => {
    if (spayment.spayment_type_id.name == "Full Payment") {
        textPaidAmount.value = parseFloat(textNetAmount.value);
        // cpayment.cpayment_type_id = selectCPaymentType.value;
        // cpayment.total_amount = textTotalAmount.value
        // cpayment.paid_amount = textPaidAmount.value;
        textPaidAmount.style.border = "2px solid green";
        calculateBalanceAmount();
    } else (spayment.spayment_type_id.name != "Full Payment")
    {
        generateNetAmount();
        calculateBalanceAmount();
    }
}