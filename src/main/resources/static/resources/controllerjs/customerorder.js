//Access Browser onload event
window.addEventListener('load', () => {

    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Customer Order");

    $('[data-bs-toggle= "tooltip"]').tooltip();

    //call table refresh function
    refreshCOrderTable();

    //call form refresh function
    refreshCOrderForm();

});

//create function for refresh table record
const refreshCOrderTable = () => {
    //create array for store employee data list

    corders = ajaxGetRequest("/corder/findall")

    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getCustomername, datatype: 'function'},
        {property: 'required_date', datatype: 'string'},
        {property: getCake, datatype: 'function'},
        {property: 'total_amount', datatype: 'string'},
        {property: getDelivery, datatype: 'function'},
        {property: getCOrderStatus, datatype: 'function'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoTable(tableCOrder, corders, displayProperty, refillCOrderForm, deleteCOrder, printCOrder, true, userPrivilege);

    //disable delete button
    corders.forEach((element, index) => {
        if (element.customerorderstatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tableCOrder.children[1].children[index].children[8].children[1].disabled = "disabled";
            }
        }
    });

    //edit button disable
    corders.forEach((element, index) => {
        if (element.customerorderstatus_id.name == "Completed") {
            if (userPrivilege.delete) {
                tableCOrder.children[1].children[index].children[8].children[1].disabled = "disabled";
            }
        }
    });

    //edit button disable
    corders.forEach((element, index) => {
        if (element.customerorderstatus_id.name == "Completed") {
            if (userPrivilege.update) {
                tableCOrder.children[1].children[index].children[8].children[0].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $('#tableCOrder').dataTable();

}

const getCustomername = (ob) => {
    return ob.customer_id.name;

}

const getCake = (ob) => {

    let poCake = "";
    ob.customerOrderHasCakeItemList.forEach((element, index) => {
        if (index == ob.customerOrderHasCakeItemList.length - 1) {
            poCake = poCake + element.cake_item_id.name;
        } else {
            poCake = poCake + element.cake_item_id.name + " , ";
        }

    });

    return poCake;

}

const getDelivery = (ob) => {
    if (ob.delivery_required) {
        return 'Required';
    } else {
        return 'Not Required';
    }
}
const getCOrderStatus = (rowOb) => {
    if (rowOb.customerorderstatus_id.name == 'Prepared') {
        return '<p class="prep-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Pending') {
        return '<p class="pending-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Processing') {
        return '<p class="pending-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Completed') {
        return '<p class="completed-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Confirmed') {
        return '<p class="confirm-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Deleted') {
        return '<p class="delete-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
}

//create function for refresh customer form
const refreshCOrderForm = () => {
    //create empty object
    //employee = new Object();
    corder = {};
    oldcorder = null;

    //combination of porder object and porderhasingredient object list
    //meken inner table eka fill karanna puluwan .......
    corder.customerOrderHasCakeItemList = [];

    customer = ajaxGetRequest("/customer/findall");
    fillDataIntoSelect(selectCustomer, "Select Customer", customer, 'name');
    selectCustomer.disabled = false;

    corderstatuses = ajaxGetRequest("/corderstatus/findall");
    fillDataIntoSelect(selectCorderStatus, 'Select status', corderstatuses, 'name', 'Confirmed');
    corder.customerorderstatus_id = JSON.parse(selectCorderStatus.value)
    selectCorderStatus.disabled = false;

    //need to set default color
    dateRequiredate.style.border = '1px solid #dee2e6';
    textTotalAmount.style.border = '1px solid #dee2e6';
    textNote.style.border = '1px solid #dee2e6';
    selectCustomer.style.border = '1px solid #dee2e6';
    selectCorderStatus.style.border = '2px solid green';
    corder.delivery_required = false;
    chkDelivery.checked = false;

    //set min date and max date
    let currentDate = new Date();
    let maxDate = new Date();

    let minMonth = currentDate.getMonth() + 1;
    if (minMonth < 10) {
        minMonth = '0' + minMonth;
    }

    let minDay = currentDate.getDate();
    if (minDay < 10) {
        minDay = '0' + minDay;
    }

    dateRequiredate.min = currentDate.getFullYear() + '-' + minMonth + '-' + minDay;

    maxDate.setDate(maxDate.getDate() + 30);

    let maxMonth = maxDate.getMonth() + 1;
    if (maxMonth < 10) {
        maxMonth = '0' + maxMonth;
    }

    let maxDay = maxDate.getDate();
    if (maxDay < 10) {
        maxDay = '0' + maxDay;
    }

    dateRequiredate.max = maxDate.getFullYear() + '-' + maxMonth + '-' + maxDay;

    // update button disable

    buttonUpdateCOrder.disabled = "disabled";
    //buttonEmployeeUpdate.style.cursor = "not-allowed";
    $("#buttonUpdateCOrder").css("cursor", "not-allowed");

    if (userPrivilege.insert) {
        buttonAddCOrder.disabled = "";
        $("#buttonAddCOrder").css("cursor", "pointer");
    } else {
        buttonAddCOrder.disabled = "disabled";
        $("#buttonAddCOrder").css("cursor", "not-allowed");
    }

    //call refresh inner form and table
    refreshInnerCakeFormAndTable();
}

//define function for refresh inner form and table
const refreshInnerCakeFormAndTable = () => {

    // refresh inner form
    cordercake = {};
    oldcordercake = null;

    //all lists comes from ingredient table...
    cakeitems = ajaxGetRequest("/cakeitem/listbyavailable");
    fillDataIntoSelect(selectCake, "Select Cake", cakeitems, "name");
    selectCake.disable = false;

    //other way
    // ingredients = ajaxGetRequest("/ingredient/listbyavailable");
    // fillDataIntoDataList(dataListIng, ingredients, "code", "name");
    // textIngName.disable = false;
    //textIngName.value = "";
    //textIngName.style.border = "1px solid #dee2e6"

//set value empty and set color into default
    selectCake.value = "";
    selectCake.style.border = "1px solid #dee2e6"
    textPrice.value = "";
    textPrice.style.border = "1px solid #dee2e6"
    textquantity.value = "";
    textquantity.style.border = "1px solid #dee2e6"
    textLinePrice.value = "";
    textLinePrice.style.border = "1px solid #dee2e6"


    //need to refresh inner table

    const columns = [
        {property: getCakeName, datatype: 'function'},
        {property: getPrice, datatype: 'function'},
        {property: 'quantity', datatype: 'string'},
        {property: getLinePrice, datatype: 'function'}];

    //need to refresh inner table
    fillDataIntoInnerTable(tableCOrderCake, corder.customerOrderHasCakeItemList, columns, deleteInnerCake, true);

    let totalAmount = 0.00;
    corder.customerOrderHasCakeItemList.forEach(element => {
        totalAmount = parseFloat(totalAmount) + parseFloat(element.line_price);
    });

    textTotalAmount.value = parseFloat(totalAmount).toFixed(2);

    if (totalAmount == 0.00) {
        corder.total_amount = null;
        textTotalAmount.style.border = "1px solid #dee2e6";
    } else {
        textTotalAmount.style.border = "2px solid green";
        corder.total_amount = textTotalAmount.value;
    }

}

const calculateCorderTotalAmount = () => {

    let discount = cake_item.textDiscount.value;

    if (new RegExp('^[0-9][0-9]{0,3}$').test(discount)) {
        textTotalAmount.value = parseFloat(cake_item.textPrice.value) - parseFloat(cake_item.textPrice.value * (cake_item.discount / 100)).toFixed(2);
        corder.total_amount = textTotalAmount.value;
        textTotalAmount.style.border = "2px solid green";

    }
}

const getCakeName = (ob) => {
    return ob.cake_item_id.name;
}

//parse float eken float widiyata convert unata, tofixed kalama string wenawa,
const getPrice = (ob) => {
    return parseFloat(ob.price).toFixed(2);
}

const getLinePrice = (ob) => {
    return parseFloat(ob.line_price).toFixed(2);
}

const deleteInnerCake = (ob, rowind) => {

    let userConfirm = confirm("Are you sure to delete following cake.... ? \n" + ob.cake_item_id.name);
    if (userConfirm) {
        corder.customerOrderHasCakeItemList.splice(rowind, 1);
        alert("Delete Successfully..!")
        refreshInnerCakeFormAndTable();

    }
}

const checkAvailability = () => {

    let selectedCake = JSON.parse(selectCake.value);

    let extind = corder.customerOrderHasCakeItemList.map(cocake => cocake.cake_item_id.id).indexOf(selectedCake.id);
    if (extind != -1) {
        alert("Selected Cake Allready exist..!");
        cakeitems = ajaxGetRequest("/cakeitem/findall");
        fillDataIntoSelect(selectCake, "Select Cake", cakeitems, "name");
        selectCake.style.border = "1px solid #dee2e6";
        cordercake.cake_item_id = null;
    } else {
        textPrice.value = parseFloat(selectedCake.price).toFixed(2);
        textPrice.style.border = "2px solid green";
        cordercake.price = textPrice.value;
        textPrice.disabled = "disabled";
    }
}

const calculateLinePrice = () => {

    //textquantity ,
    if (new RegExp("^[1-9][0-9]{0,5}$").test(textquantity.value)) {
        textLinePrice.value = (parseFloat(textquantity.value) * parseFloat(textPrice.value)).toFixed(2);
        textLinePrice.style.border = "2px solid green";
        textquantity.style.border = "2px solid green";
        cordercake.quantity = textquantity.value;
        cordercake.line_price = textLinePrice.value;
        buttonInnerCakeAdd.disabled = "";

    } else {
        buttonInnerCakeAdd.disabled = "disabled";
        textquantity.style.border = "2px solid red";
        textLinePrice.value = "";
        cordercake.quantity = null;
        cordercake.line_price = null;
    }
}

const calculateTotalAmount = () => {

}

const checkInnerFormError = () => {
    let errors = "";

    if (cordercake.cake_item_id == null) {
        errors = errors + "Please Select Cake...! \n";

    }

    if (cordercake.price == null) {
        errors = errors + "Please Enter Price...! \n";

    }

    if (cordercake.quantity == null) {
        errors = errors + "Please Enter Quantity...! \n";

    }

    if (cordercake.line_price == null) {
        errors = errors + "Please Enter Line Price...! \n";

    }

    return errors;

}

const buttonInnerCakeAdd = () => {

    //need to check errors
    let errors = checkInnerFormError();

    if (errors == "") {
        // get user confirmation
        let userConfirm = confirm("Are you sure to add cake.. ?");
        if (userConfirm) {
            // add object in to array
            alert("Save successfully...!");
            corder.customerOrderHasCakeItemList.push(cordercake);
            refreshInnerCakeFormAndTable();

        }
    } else {
        alert("Save not successfully...! has some error \n" + errors);
    }

}


//delete employee record
const deleteCOrder = (rowOb, rowInd) => {
    const corderConfirm = confirm('Are you sure to delete following customer order \n' + rowOb.code);
    if (corderConfirm) {
        //delete service
        let serverResponce = ajaxRequestBody("/corder", "DELETE", rowOb);
        if (serverResponce == "OK") {
            alert('Delete Sucessfully...! \n');
            //need to refresh table and form
            refreshCOrderTable();
            formCOrder.reset();
            refreshCOrderForm();
            //need to hide modal
            $('#modalCOrderAddForm').modal('hide');
        } else {
            alert('Delete Not Sucessfully...! Have some errors \n' + serverResponce);
        }
    }

}


//create function for check form error
const checkError = () => {

    let errors = "";

    if (corder.customer_id.name == null) {
        errors = errors + 'Please select customer...! \n';
    }

    if (corder.required_date == null) {
        errors = errors + 'Please enter Required date...! \n';
    }

    if (corder.total_amount == null) {
        errors = errors + 'Please enter Total amount...! \n';
    }

    if (corder.delivery_required == null) {
        errors = errors + 'Please select delivery...! \n';
    }

    if (corder.customerorderstatus_id == null) {
        errors = errors + 'Please select customer order status...! \n';
    }

    return errors;
}

//create function for add button
const buttonCOrderAdd = () => {
    console.log("Submit");
    console.log(corder);

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm(' Are you sure to add following customer order...? \n '
            + '\n Customer is : ' + corder.customer_id.name
            + '\n Required date is : ' + corder.required_date
            + '\n Total amount is : ' + corder.total_amount
            + '\n Customer order Status is : ' + corder.customerorderstatus_id.name
        );

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            let ServerResponce = ajaxRequestBody("/corder", "POST", corder);

            // 4. check back end responce
            //if (ServerResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(ServerResponce)) {
                alert('Save Sucessfully...! \n' + ServerResponce);
                //need to refresh table and form
                refreshCOrderTable();
                formCOrder.reset();
                refreshCOrderForm();
                //need to hide modal
                $('#modalCOrderAddForm').modal('hide');
            } else {
                alert('Save Not Sucessfully...! Have some errors \n' + ServerResponce);
            }
        }

    } else {
        alert('Form has some errors \n' + formErrors);
    }

}

//create refill function
const refillCOrderForm = (rowOb, rowInd) => {
    $('#modalCOrderAddForm').modal('show');

    corder = JSON.parse(JSON.stringify(rowOb));
    oldcorder = JSON.parse(JSON.stringify(rowOb));

    console.log(corder);
    console.log(oldcorder);

    //selectCustomer
    fillDataIntoSelect(selectCustomer, 'Select customer', customer, 'name',
        corder.customer_id.name);
    selectCustomer.disabled = true;

    dateRequiredate.value = corder.required_date;

    if (corder.note != null)
        textNote.value = corder.note;
    else textNote.value = "";

    //selectEmployeeStatus
    fillDataIntoSelect(selectCorderStatus, 'Select status', corderstatuses, 'name',
        corder.customerorderstatus_id.name);
    selectCorderStatus.disabled = false;

    if (corder.delivery_required) {
        chkDelivery.checked = true;
        chkLblDelivery.innerText = 'Delivery required';
    } else {
        chkDelivery.checked = false;
        chkLblDelivery.innerText = 'Delivery not required';
    }

    refreshInnerCakeFormAndTable()

    textTotalAmount.value = parseFloat(corder.total_amount).toFixed(2);

    // set valid color for element
    selectCustomer.style.border = "2px solid green";
    dateRequiredate.style.border = "2px solid green";
    selectCorderStatus.style.border = "2px solid green";

    if (corder.note != null)
        textNote.style.border = "2px solid green";
    else textNote.style.border = "'1px solid #dee2e6'";

    // add button disable
    // update true nam button eka unable wenna one
    // false nam button eka disable wenawa.. cusor pointor wenne na.. cursor not-allowed wenawa
    if (userPrivilege.update) {
        buttonUpdateCOrder.disabled = "";
        $("#buttonUpdateCOrder").css("cursor", "pointer");
    } else {
        buttonUpdateCOrder.disabled = "disabled";
        $("#buttonUpdateCOrder").css("cursor", "not-allowed");
    }

    buttonAddCOrder.disabled = "disabled";
    $("#buttonAddCOrder").css("cursor", "not-allowed");

}


//define method for check updates
const checkFormUpdate = () => {
    let updates = "";

    if (corder.required_date != oldcorder.required_date) {
        updates = updates + "Required date is Updated \n";
    }

    if (corder.customerOrderHasCakeItemList.length != oldcorder.customerOrderHasCakeItemList.length) {
        updates = updates + "Order Cake change \n";
    } else {
        let extCakeCount = 0;
        for (const newOrderCake of corder.customerOrderHasCakeItemList) {
            for (const oldOrderCake of oldcorder.customerOrderHasCakeItemList) {
                if (newOrderCake.cake_item_id.id == oldOrderCake.cake_item_id.id) {
                    extCakeCount = extCakeCount + 1;
                }
            }
        }

        if (extCakeCount != corder.customerOrderHasCakeItemList.length) {
            updates = updates + "Order Cake change \n";
        }
    }

    if (corder.total_name != oldcorder.total_name) {
        updates = updates + "Total amount is Updated \n";
    }

    if (corder.delivery_required != corder.delivery_required) {
        updates = updates + "Delivery is change \n";
    }

    if (corder.note != oldcorder.note) {
        updates = updates + "Note is Updated \n";
    }

    if (corder.customerorderstatus_id.name != oldcorder.customerorderstatus_id.name) {
        updates = updates + "Customer Order Status is Updated \n";
    }

    return updates;
}

//define function for corder update
const buttonCOrderUpdate = () => {
    console.log("update");
    console.log(corder);
    console.log(oldcorder);

    //check form error
    // let errors = checkFormError();
    // if (errors == "")
    {
        //check form update
        let updates = checkFormUpdate();
        //it means as updates thiyenawa....
        if (updates != "") {
            //user confiramtion
            let userConfirm = confirm(updates + "\n Are you sure to update following changes........!"); //following changes...
            if (userConfirm) {
                //call put service is checked if its true

                let serverResponce = ajaxRequestBody("/corder", "PUT", corder)
                //check put serviceresponse

                if (serverResponce == "OK") {
                    alert("Update Successfully.....!");

                    refreshCOrderTable();
                    formCOrder.reset();
                    refreshCOrderForm();
                    //need to hide modal
                    $('#modalCOrderAddForm').modal('hide');

                } else {
                    alert("Fail to update changes....! \n" + serverResponce);
                }
            }

        } else {
            alert("Nothing to Update....!");
        }
    }

}

//create print function
const printCOrder = (ob, rowInd) => {

    //need to get full object
    const cOrderPrint = ob;

    for (let i = 0; i < tableCOrder.children[1].children.length; i++) {
        tableCOrder.children[1].children[i].style.backgroundColor = 'white';
    }

    tableCOrder.children[1].children[rowInd].style.backgroundColor = '#ffef96';

    tdCode.innerText = cOrderPrint.code;
    tdName.innerText = cOrderPrint.customer_id.name;
    tdDate.innerText = cOrderPrint.required_date;
    tdTotal.innerText = cOrderPrint.total_amount;
    tdStatus.innerText = cOrderPrint.customerorderstatus_id.name;

    const columns = [
        {property: getCakeName, datatype: 'function'},
        {property: getPrice, datatype: 'function'},
        {property: 'quantity', datatype: 'string'},
        {property: getLinePrice, datatype: 'function'}];

    //need to refresh inner table
    fillDataIntoInnerTablePrint(tablePrintCorderCake, cOrderPrint.customerOrderHasCakeItemList, columns);


    $('#modalPrintCorder').modal('show');
}

const printCOrderTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Customer Order</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Customer Order Detail</h2>' +
        printCOrderTable.outerHTML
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
    refreshCOrderTable();

    //need to hide modal
    $('#modalPrintCorder').modal('hide');
}