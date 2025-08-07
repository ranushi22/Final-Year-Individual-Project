//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Customer Payment");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshCPaymentTable();

    //call form refresh function
    refreshCPaymentForm();

});

//create function for refresh table record
const refreshCPaymentTable = () => {
    //create array for store employee data list

    cpayments = ajaxGetRequest("/cpayment/findall");


    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getCordercode, datatype: 'function'},
        {property: getPaidMethod, datatype: 'function'},
        {property: 'total_amount', datatype: 'string'},
        {property: getCPaymentStatus, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTablewithprint(tableCPayment, cpayments, displayProperty, printCPayment, true, userPrivilege);

//disable delete button
    cpayments.forEach((element, index) => {
        if (element.customerpayment_status_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableCPayment.children[1].children[index].children[8].children[1].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableCPayment').dataTable();

}

const getCordercode = (ob) => {
    return ob.customer_order_id.code + "-" + ob.customer_order_id.customer_id.name;
}

const getPaidMethod = (ob) => {
    return ob.paid_method;
}

const getCPaymentStatus = (rowOb) => {
    if (rowOb.customerpayment_status_id.name == 'Completed') {
        return '<p class="completed-status">' + rowOb.customerpayment_status_id.name + '</p>';

    }
}

//create function for refresh customer form
const refreshCPaymentForm = () => {
    //create empty object
    //employee = new Object();
    cpayment = {};
    oldcpayment = null;

    //order list without payment
    corderlistWithoutCpayment = ajaxGetRequest("/corder/listwithoutpayment");
    fillDataIntoSelect(selectCustomerOrder, 'Select Customer Order', corderlistWithoutCpayment, 'code', 'customer_id.name');

    corder = ajaxGetRequest("/corder/listprepared");
    fillDataIntoSelectTwo(selectCustomerOrder, "Select Customer Order", corder, 'code', 'customer_id.name');

    // cpaymenttypes = ajaxGetRequest("/cpaymenttype/findall")
    // fillDataIntoSelect(selectCPaymentType, 'Select Type', cpaymenttypes, 'name', 'selectCPaymentType');
    // cpayment.cpayment_type_id = JSON.parse(selectCPaymentType.value)

    cpaymentstatuses = ajaxGetRequest("/cpaymentstatus/findall");
    fillDataIntoSelect(selectCPaymentStatus, 'Select status', cpaymentstatuses, 'name', 'Completed');
    cpayment.customerpayment_status_id = JSON.parse(selectCPaymentStatus.value)
    selectCPaymentStatus.disabled = true;

    //get corder list without cpayment
    //corderListWithoutCpayment = ajaxGetRequest("/corder/listwithoutspayment");
    //fillDataIntoSelect(selectCustomerOrder, "Select corder", corderListWithoutCpayment, 'code')

    //need to set default color
    selectCustomerOrder.style.border = '1px solid #dee2e6';
    selectPaidMethod.style.border = '1px solid #dee2e6';
    textTotalAmount.style.border = '1px solid #dee2e6';
    textPaidAmount.style.border = '1px solid #dee2e6';
    textBalanceAmount.style.border = '1px solid #dee2e6';
    selectCPaymentStatus.style.border = '2px solid green';

}


//delete cpayment record
// const deleteCPayment = (rowOb , rowInd) => {
//     const cpaymentConfirm = confirm('Are you sure to delete following payment \n' + rowOb.name);
//     if (cpaymentConfirm) {
//         //delete service
//         let serverResponce = ajaxRequestBody("/cpayment" , "DELETE"  , rowOb);
//         if (serverResponce == "OK") {
//             alert('Delete Sucessfully...! \n');
//             //need to refresh table and form
//             refreshCPaymentTable();
//             formCPayment.reset();
//             refreshCPaymentForm();
//             //need to hide modal
//             $('#modalCPaymentAddForm').modal('hide');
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

    if (cpayment.customer_order_id.code == null) {
        errors = errors + 'Please select order code...! \n';
    }

    if (cpayment.customerpayment_status_id == null) {
        errors = errors + 'Please select customer payment status...! \n';
    }

    if (cpayment.total_amount == null) {
        errors = errors + 'Please enter total amount...! \n';
    }

    if (cpayment.paid_method == null) {
        errors = errors + 'Please select paid method...! \n';
    }

    if (cpayment.paid_amount == null) {
        errors = errors + 'Please enter paid amount...! \n';
    }

    if (cpayment.balance_amount == null) {
        errors = errors + 'Please enter balance amount...! \n';
    }


    return errors;
}

//create function for add button
const buttonCPaymentAdd = () => {
    console.log("Submit");
    console.log(cpayment);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following payment...? \n '
            + '\n Order is : ' + cpayment.customer_order_id.code
            + '\n Paid Method is : ' + cpayment.paid_method
            + '\n Total Amount is : ' + cpayment.total_amount
            + '\n Paid Amount is : ' + cpayment.paid_amount
            + '\n Balance Amount is : ' + cpayment.balance_amount
            + '\n Payment Status is : ' + cpayment.customerpayment_status_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let serverResponce = ajaxRequestBody("/cpayment", "POST", cpayment);

            // 4. check back end responce
            if (serverResponce == 'OK') {
                //   if (new RegExp('^[0-9]{8}$').test(ServerResponce)){
                alert('Save Sucessfully...!');
                //need to refresh table and form
                refreshCPaymentTable();
                formCPayment.reset();
                refreshCPaymentForm();
                //need to hide modal
                $('#modalCPaymentAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + serverResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
// const refillCPaymentForm = (rowOb, rowInd) =>{
//     $('#modalCPaymentAddForm').modal('show');
//
//     cpayment = JSON.parse(JSON.stringify(rowOb));
//     oldcpayment = JSON.parse(JSON.stringify(rowOb));
//
//     console.log(cpayment);
//     console.log(oldcpayment);
//
//     selectCustomerOrder.value = cpayment.type;
//     selectPaidMethod.value = cpayment.paid_method;
//     textTotalAmount.value = cpayment.total_amount;
//     textPaidAmount.value = cpayment.paid_amount;
//     textBalanceAmount.value = cpayment.balance_amount;
//
//     //selectEmployeeStatus
//     fillDataIntoSelect(selectCPaymentStatus, 'Select status', cpaymentstatuses, 'name',
//         cpayment.customerpayment_status_id.name);
//
//     fillDataIntoSelect(selectCustomerOrder, "Select Customer Order", corder, 'code',
//         cpayment.customer_order_id.code);
//
//
//     // Add button disable
//
//     // update true nam button eka unable wenna one
//     // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
//     if (userPrivilege.update) {
//         buttonUpdateCpay.disabled = "";
//         $("#buttonUpdateCpay").css("cursor", "pointer");
//     } else {
//         buttonUpdateCpay.disabled = "disabled";
//         $("#buttonUpdateCpay").css("cursor", "not-allowed");
//     }
//
//     buttonAddCpay.disabled = "disabled";
//     $("#buttonAddCpay").css("cursor", "not-allowed");
//
// }

//define method for check updates
// const checkUpdate = () => {
//     let updates = "";
//
//     if (cpayment.customer_order_id.code != oldcpayment.customer_order_id.code) {
//         updates = updates + "Order is change \n";
//     }
//
//     if (cpayment.paid_method != oldcpayment.paid_method) {
//         updates = updates + "Paid Method is change \n";
//     }
//
//     if (cpayment.total_amount != oldcpayment.total_amount) {
//         updates = updates + "Total Amount is change \n";
//     }
//
//     if (cpayment.paid_amount != oldcpayment.paid_amount) {
//         updates = updates + "Paid Amount is change \n";
//     }
//
//     if (cpayment.balance_amount != oldcpayment.balance_amount) {
//         updates = updates + "Balance amount is change \n";
//     }
//
//     if (cpayment.customerpayment_status_id != oldcpayment.customerpayment_status_id) {
//         updates = updates + "Payment Status is change \n";
//     }
//
//     return updates;
// }
//
// //define function for customer update
// const buttonCPaymentUpdate = () => {
//     console.log("Update button");
//     console.log(cpayment);
//     console.log(oldcpayment);
//     //check form error
//     let errors = checkError();
//     if (errors == "") {
//         //check form update
//         let updates = checkUpdate();
//         if (updates != "") {
//             // cell put services
//             let userConfirm = confirm("Are you sure to update following changers.. ? \n" + updates);
//             if (userConfirm) {
//                 let updateServicesResponces = ajaxRequestBody("/cpayment" , "PUT" , cpayment);
//                 if (updateServicesResponces == 'OK') {
//                     alert('Update Sucessfully...! \n');
//                     //need to refresh table and form
//                     refreshCPaymentTable();
//                     formCPayment.reset();
//                     refreshCPaymentForm();
//                     //need to hide modal
//                     $('#modalCPaymentAddForm').modal('hide');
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


const generateTotalAmount = () => {
    console.log(selectCustomerOrder.value);
    console.log(JSON.parse(selectCustomerOrder.value));

    textTotalAmount.value = parseFloat(JSON.parse(selectCustomerOrder.value).total_amount) - parseFloat(JSON.parse(selectCustomerOrder.value).balance_amount); //set value
    cpayment.total_amount = textTotalAmount.value;  // bind value
    textTotalAmount.style.border = "2px solid green";
}

const calculateBalanceAmount = () => {


    //textquantity ,
    if (new RegExp("^[1-9][0-9]{0,5}$").test(textPaidAmount.value) && parseFloat(textTotalAmount.value) <= parseFloat(textPaidAmount.value)) {
        textBalanceAmount.value = (parseFloat(textPaidAmount.value) - parseFloat(textTotalAmount.value)).toFixed(2);
        textBalanceAmount.style.border = "2px solid green";
        textPaidAmount.style.border = "2px solid green";
        cpayment.paid_amount = textPaidAmount.value;
        cpayment.balance_amount = textBalanceAmount.value;
        buttonCPaymentAdd.disabled = "";

    } else {
        buttonCPaymentAdd.disabled = "disabled";
        textPaidAmount.style.border = "2px solid red";
        textBalanceAmount.value = "";
        cpayment.paid_amount = null;
        cpayment.balance_amount = null;
    }
}

const generatePaidAmount = () => {
    if (cpayment.cpayment_type_id.name == "Full Payment") {
        textPaidAmount.value = parseFloat(textTotalAmount.value);
        // cpayment.cpayment_type_id = selectCPaymentType.value;
        // cpayment.total_amount = textTotalAmount.value
        // cpayment.paid_amount = textPaidAmount.value;
        textPaidAmount.style.border = "2px solid green";
        calculateBalanceAmount();
    } else (cpayment.cpayment_type_id.name != "Full Payment")
    {
        generateTotalAmount();
        calculateBalanceAmount();
    }
}

//create print function
const printCPayment = (ob, rowInd) => {

    //need to get full object
    const cPaymentPrint = ob;

    for (let i = 0; i < tableCPayment.children[1].children.length; i++) {
        tableCPayment.children[1].children[i].style.backgroundColor = 'white';
    }

    tableCPayment.children[1].children[rowInd].style.backgroundColor = '#ffef96';

    tdCode.innerText = cPaymentPrint.code;
    tdCorder.innerText = cPaymentPrint.customer_order_id.code + "-" + cPaymentPrint.customer_order_id.customer_id.name;
    tdPmethod.innerText = cPaymentPrint.paid_method;
    tdTotal.innerText = cPaymentPrint.total_amount;
    tdPaid.innerText = cPaymentPrint.paid_amount;
    tdBalance.innerText = cPaymentPrint.balance_amount;
    tdStatus.innerText = cPaymentPrint.customerpayment_status_id.name;


    $('#modalPrintCpayment').modal('show');
}

const printCPaymentTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Customer Payment</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Customer Payment Detail</h2>' +
        printCPaymentTable.outerHTML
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
    refreshCPaymentTable();

    //need to hide modal
    $('#modalPrintCpayment').modal('hide');
}