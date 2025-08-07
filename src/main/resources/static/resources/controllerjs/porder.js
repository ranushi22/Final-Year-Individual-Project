/* console.log('Browser Load'); // Priority 1

To catch the table in js we can use as,

1. Creating a const variable. here tableuser is an element

const tableUser =document.querySelector('#tableUser');   // can use getelementbyid instead of query selector
console.log(tableUser); // output will be null because we have link the script tag in head part so to avoid it have to link in end of the body tag

2. browser on load event
a. By Creating Annonymous Function
 window.onload = function() {
    console.log('Browser on Load'); // same priority
 }

 b. event function
 window.addEventListener ('load',() =>{
    console.log('Browser on Load-1');
 })

 */

// instead of load we can use DOMContentLoaded,  Priority 2
window.addEventListener('load', () => {

    //module name in module table should be same
    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Purchase Order");
    //privilege object eka global kara hamathanama use karanna oneh nissa


    //tooltip unable
    $('[ data-bs-toggle="tooltip" ]').tooltip();

    //here calling the refresh function when the browswer is loading
    refreshPurchaseOrderTable();

    //calling the form refresh function
    refreshPurchaseOrderForm();
});

const refreshPurchaseOrderTable = () => {

    purchaseorders = ajaxGetRequest("/porder/findall");

    //object count == table column count
    //string - number / string / date
    //function - object / array / boolean

    const displayPropertyList = [
        {property: 'code', datatype: 'string'},
        {property: getSuppliername, datatype: 'function'},
        {property: getIngredient, datatype: 'function'},
        {property: 'require_date', datatype: 'string'},
        {property: getTotalAmount, datatype: 'function'},
        {property: getPurchaseOrderStatus, datatype: 'function'}];

    //call function fill data into table. this is an reusbale function

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility, privilegeOb);
    fillDataIntoTable(tablePorder, purchaseorders, displayPropertyList, refillPOrderForm, deletePOrder, printPOrder, true, userPrivilege);

    //disable delete button
    purchaseorders.forEach((element, index) => {
        if (element.purchasestatus_id.name == "Deleted") {
            if (userPrivilege.delete) {
                tablePorder.children[1].children[index].children[7].children[1].disabled = "disabled";
            }
        }
    });

    //edit button disable
    purchaseorders.forEach((element, index) => {
        if (element.purchasestatus_id.name == "Received") {
            if (userPrivilege.delete) {
                tablePorder.children[1].children[index].children[7].children[1].disabled = "disabled";
            }
        }
    });

    //edit button disable
    purchaseorders.forEach((element, index) => {
        if (element.purchasestatus_id.name == "Received") {
            if (userPrivilege.update) {
                tablePorder.children[1].children[index].children[7].children[0].disabled = "disabled";
            }
        }
    });

    //link for table search and sort item
    $("#tablePorder").dataTable();

}

const getIngredient = (ob) => {

    let poIngredient = "";
    ob.purchaseOrderHasIngredientList.forEach((element, index) => {
        if (index == ob.purchaseOrderHasIngredientList.length - 1) {
            poIngredient = poIngredient + element.ingredient_id.name;
        } else {
            poIngredient = poIngredient + element.ingredient_id.name + " , ";
        }

    });

    return poIngredient;
}
const getSuppliername = (ob) => {
    return ob.supplier_id.name;
}

const getTotalAmount = (ob) => {
    return parseFloat(ob.total_amount).toFixed(2);
}

//get year
// const getRequireDateyear = (ob) => {
//     return new Date(ob.require_date).getFullYear();
// or
//     return ob.require_date.splite("-")[0];
// }

//create function get porder status
const getPurchaseOrderStatus = (ob) => {


    if (ob.purchasestatus_id.name == 'Requested') {
        return '<p class = "requested-status">' + ob.purchasestatus_id.name + '</p>';
    }
    if (ob.purchasestatus_id.name == 'Received') {
        return '<p class = "received-status">' + ob.purchasestatus_id.name + '</p>';
    }
    if (ob.purchasestatus_id.name == 'Deleted') {
        return '<p class = "delete-status">' + ob.purchasestatus_id.name + '</p>';
    }

}

// form Refresh Function
const refreshPurchaseOrderForm = () => {
    // by creating an object its easy to connect the datas directly with backend
    porder = {};
    oldporder = null;      //update color change eka thiyana nisa

    //combination of porder object and porderhasingredient object list
    //meken inner table eka fill karanna puluwan .......
    porder.purchaseOrderHasIngredientList = [];

    // selectSupplier.addEventListener('change', event => {
    //
    //     ingredientList = ajaxGetRequest("/ingredient/listbyingredient/"+ JSON.parse(selectSupplier.value).id);
    //     fillDataIntoSelect(selectIngredient,"Select Ingredient",ingredientList,"ingredientname");
    //
    // })

    suppliers = ajaxGetRequest("/supplier/listbyactive");
    fillDataIntoSelect(selectSupplier, "Select Supplier", suppliers, "name");
    selectSupplier.disabled = false;

    porderstatuses = ajaxGetRequest("/porderstatus/findall");
    fillDataIntoSelect(selectPOrderStatus, 'Select status', porderstatuses, 'name', 'Requested');
    porder.purchasestatus_id = JSON.parse(selectPOrderStatus.value);
    selectPOrderStatus.style.border = "2px solid green"

    //need to empty all static elements
    dateRequiredate.value = '';
    textTotalAmount.value = '';
    //textNote.value = '';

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

    //need to set default color
    selectSupplier.style.border = '1px solid #dee2e6';
    dateRequiredate.style.border = '1px solid #dee2e6';
    textTotalAmount.style.border = '1px solid #dee2e6';
    //textNote.style.border = '1px solid #dee2e6';
    selectPOrderStatus.style.color = '1px solid #dee2e6';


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

    //call refresh inner form and table
    refreshInnerIngFormAndTable();

}

//define function for refresh inner form and table
const refreshInnerIngFormAndTable = () => {

    // refresh inner form
    porderingredient = {};
    oldporderingredient = null;
    porderingredient.ingredients = new Array();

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
    fillDataIntoInnerTable(tablePOrderIng, porder.purchaseOrderHasIngredientList, columns, deleteInnerIng, true);

    let totalAmount = 0.00;
    porder.purchaseOrderHasIngredientList.forEach(element => {
        totalAmount = parseFloat(totalAmount) + parseFloat(element.line_price);
    });

    textTotalAmount.value = parseFloat(totalAmount).toFixed(2);

    if (totalAmount == 0.00) {
        porder.total_amount = null;
        textTotalAmount.style.border = "1px solid #dee2e6";
    } else {
        textTotalAmount.style.border = "2px solid green";
        porder.total_amount = textTotalAmount.value;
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

// const refillInnerIngForm = (ob, rowind) => {
//     porderingredient = JSON.parse(JSON.stringify(ob));
//     oldporderingredient = JSON.parse(JSON.stringify(ob));
//
//     innerRowid = rowind;
//     ingredients = ajaxGetRequest("/ingredient/listbyavailable");
//     fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name", ob.ingredient_id.name);
//     selectIngredient.diable = true;
//
//     //set Value into static element
//     //elementid.value = ob.relevantProertyname
//     textUnitPrice.value = parseFloat(ob.unit_price).toFixed(2);
//     textquantity.value = ob.quantity;
//     textLinePrice.value = parseFloat(ob.line_price).toFixed(2);

//diable inner add button

// }

// const buttonInnerIngUpdate = () => {
//
//     if (textQuantity.value != porder.purchaseOrderHasIngredientList[innerRowid].quantity){
//         let userConfirm = confirm("Are you sure to update...?");
//         if (userConfirm) {
//             porder.purchaseOrderHasIngredientList[innerRowid].quantity = textQuantity.value;
//             porder.purchaseOrderHasIngredientList[innerRowid].line_price = textLinePrice;
//             refreshInnerIngFormAndTable()
//         }
//     } else {
//         alert("Nothing updated...!");
//     }
// }

const deleteInnerIng = (ob, rowind) => {

    let userConfirm = confirm("Are you sure to delete following ingredient.... ? \n" + ob.ingredient_id.name);
    if (userConfirm) {
        porder.purchaseOrderHasIngredientList.splice(rowind, 1);
        alert("Delete Successfully..!")
        refreshInnerIngFormAndTable();

    }
}


const checkAvailability = () => {

    let selectedIng = JSON.parse(selectIngredient.value);

    let extind = porder.purchaseOrderHasIngredientList.map(poing => poing.ingredient_id.id).indexOf(selectedIng.id);
    if (extind != -1) {
        alert("Selected Ingredient Allready exist..!");
        ingredients = ajaxGetRequest("/ingredient/findall");
        fillDataIntoSelect(selectIngredient, "Select Ingredient", ingredients, "name");
        selectIngredient.style.border = "1px solid #dee2e6";
        porderingredient.ingredient_id = null;
    } else {
        textUnitPrice.value = parseFloat(selectedIng.unit_price).toFixed(2);
        textUnitPrice.style.border = "2px solid green";
        porderingredient.unit_price = textUnitPrice.value;
        textUnitPrice.disabled = "disabled";
    }
}

// const generateUnitPrice = () => {
//     // console.log(selectIngredient.value);
//     // console.log(JSON.parse(selectIngredient.value));
//     //
//     // textUnitPrice.value = JSON.parse(selectIngredient.value).unit_price; //set value
//     // porderingredient.unit_price = textUnitPrice.value;  // bind value
//     // textUnitPrice.style.border = "2px solid green";
//
//     selectIngredient = JSON.parse(selectIngredient.value);
//
//     let extind = porder.purchaseOrderHasIngredientList.map(poing => poing.ingredient_id.id).indexOf(selectIngredient.id);
//
//     if (extind != -1) {
//         alert("Ingredient already exist...!");
//         buttonInnerIngAdd.disabled = true;
//     } else {
//         textUnitPrice.value = parseFloat(selectIngredient.unit_price).toFixed(2);
//         porderingredient.unit_price = textUnitPrice.value;
//         textUnitPrice.style.border = "2px solid green";
//         buttonInnerIngAdd.disabled = false;
//     }
//
// }
const calculateLinePrice = () => {

    //textquantity ,
    if (new RegExp("^[1-9][0-9]{0,5}$").test(textquantity.value)) {
        textLinePrice.value = (parseFloat(textquantity.value) * parseFloat(textUnitPrice.value)).toFixed(2);
        textLinePrice.style.border = "2px solid green";
        textquantity.style.border = "2px solid green";
        porderingredient.quantity = textquantity.value;
        porderingredient.line_price = textLinePrice.value;
        buttonInnerIngAdd.disabled = "";

    } else {
        buttonInnerIngAdd.disabled = "disabled";
        textquantity.style.border = "2px solid red";
        textLinePrice.value = "";
        porderingredient.quantity = null;
        porderingredient.line_price = null;
    }
}

const checkInnerFormError = () => {
    let errors = "";

    if (porderingredient.ingredient_id == null) {
        errors = errors + "Please Select Ingredient...! \n";

    }

    if (porderingredient.unit_price == null) {
        errors = errors + "Please Enter Unit Price...! \n";

    }

    if (porderingredient.quantity == null) {
        errors = errors + "Please Enter Quantity...! \n";

    }

    if (porderingredient.line_price == null) {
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
            porder.purchaseOrderHasIngredientList.push(porderingredient);
            refreshInnerIngFormAndTable();

        }
    } else {
        alert("Save not successfully...! has some error \n" + errors);
    }

}

//create function for check form error
const checkError = () => {

    let errors = '';

    if (porder.supplier_id == null) {
        errors = errors + 'Please select supplier...! \n';
    }

    if (porder.require_date == null) {
        errors = errors + 'Please select required date...! \n';
    }

    if (porder.total_amount == null) {
        errors = errors + 'Please enter total amount...! \n';
    }

    if (porder.purchaseOrderHasIngredientList.length == 0) {
        errors = errors + 'Please add order ingredients...! \n';
    }

    if (porder.purchasestatus_id == null) {
        errors = errors + 'Please enter status...! \n';
    }

    return errors;
}

//define function for submit customer
const buttonPOrderAdd = () => {

    // 1. need to check form errors --> checkError();
    let formErrors = checkError()
    if (formErrors == "") {
        //alert('No errors');
        // 2. need to get user confirmation
        let userConfirm = window.confirm('Are You Sure To Add Following POrder..... \n'
            + '\n Supplier : ' + porder.supplier_id.name
            + '\n Ingredients  : ' + porderingredient.ingredient_id
            + '\n Total Amount : ' + porder.total_amount
            + '\n Status : ' + porder.purchasestatus_id.name);

        if (userConfirm) {
            // 3. pass data into back end
            // call ajax request body function
            // ajaxRequestBody("/url" , "METHOD" , object)
            //call response request function and pass the required parameter.
            // define karala thiyanawa variable ekak, ekata assign karagannawa me function eke output eka
            //eka check karanawa output eke thiyana msg eka okay da nadda kiyala
            let serverResponce = ajaxRequestBody("/porder", "POST", porder);

            // 4. check back end responce
            //if (serverResponce == 'OK') {
            if (new RegExp('^[0-9]{8}$').test(serverResponce)) {
                alert('Saved Successfully....');
                //need to refresh table and form
                refreshPurchaseOrderTable(); // Table reset
                formPorder.reset(); // Form reset
                refreshPurchaseOrderForm(); // Dynamic element reset
                //need to hide modal
                $('#modalPorderAddForm').modal('hide');

            } else {
                alert('Save Not Sucessfully...! Have Some Errors \n' + serverResponce);
            }
        }
    } else {
        alert('Form has some errors \n' + formErrors);
    }
}

// function for edit customer record
const refillPOrderForm = (ob, rowind) => {
    $('#modalPorderAddForm').modal('show');

    porder = JSON.parse(JSON.stringify(ob));
    oldporder = JSON.parse(JSON.stringify(ob));


    //set Value into static element
    //elementid.value = ob.relevantProertyname
    selectSupplier.value = porder.supplier_id;
    dateRequiredate.value = porder.require_date;
    //dateRequiredate.disabled = true;
    selectPOrderStatus.value = ob.purchasestatus_id;

    //optional fields
    // if (porder.note != null)
    //     textNote.value = ob.note; else textNote.value = "";


    //object eeken illaganawa property ekai eyage type ekai
    fillDataIntoSelect(selectSupplier, 'Select Supplier', suppliers, 'name', porder.supplier_id.name);
    selectSupplier.disabled = true;
    // name ----> final property
    //final propert ekai display property ekai equal wenna oneh

    fillDataIntoSelect(selectPOrderStatus, 'Select Status', porderstatuses, 'name', porder.purchasestatus_id.name);

    refreshInnerIngFormAndTable();

    textTotalAmount.value = parseFloat(porder.total_amount).toFixed(2);

    //set valid color for element

    // add button disable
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

//define function for check form updates
const checkFormUpdate = () => {
    let updates = "";
    //changes apply wenne porder ekata. propertyname != Oldemployee.propertyname

    if (porder.require_date != oldporder.require_date) {
        updates = updates + "Required Date is Changed \n";
    }

    if (porder.total_amount != oldporder.total_amount) {
        updates = updates + "Total amount is Changed " + oldporder.total_amount + "into" + porder.total_amount + "\n";
    }

    if (porder.purchaseOrderHasIngredientList.length != oldporder.purchaseOrderHasIngredientList.length) {
        updates = updates + "Order ingredient change \n";
    } else {
        let extIngCount = 0;
        for (const newOrderIng of porder.purchaseOrderHasIngredientList) {
            for (const oldOrderIng of oldporder.purchaseOrderHasIngredientList) {
                if (newOrderIng.ingredient_id.id == oldOrderIng.ingredient_id.id) {
                    extIngCount = extIngCount + 1;
                }
            }
        }

        if (extIngCount != porder.purchaseOrderHasIngredientList.length) {
            updates = updates + "Order ingredient change \n";
        }
    }

    if (porder.purchasestatus_id.name != oldporder.purchasestatus_id.name) {
        updates = updates + "Purchase Status is changed " + oldporder.purchasestatus_id.name + "into" + porder.purchasestatus_id.name + "\n";
    }

    return updates;

}
//define function for porder record
const buttonPOrderUpdate = () => {
    console.log("update");
    console.log(porder);
    console.log(oldporder);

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

                let serverResponce = ajaxRequestBody("/porder", "PUT", porder)
                //check put serviceresponse

                if (serverResponce == "OK") {
                    alert("Update Successfully.....!");

                    refreshPurchaseOrderTable(); // Table reset
                    formPorder.reset(); // Form reset
                    refreshPurchaseOrderForm(); // Dynamic element reset

                    //need to hide modal
                    $('#modalPorderAddForm').modal('hide');

                } else {
                    alert("Fail to update changes....! \n" + serverResponce);
                }
            }

        } else {
            alert("Nothing to Update....!");
        }
    }

}


// here if we use the elemet the size of the data is high also if we use an id as obid it will be array its hard to catch in an order so its better to use index of a row
const deletePOrder = (ob, rowIndex) => {
    porder = ob;
    // const userConfirm = confirm('Are You Sure to delete the following Customer details \n'+ customers[rowindex].firstName);
    const userConfirm = confirm('Are You Sure To Delete Following POrder...? \n'
        + '\n POrder ID is : ' + porder.code
        + '\n Supplier Name is : ' + porder.supplier_id.name);

    if (userConfirm) {
        //call delete services
        let serverResponce = ajaxRequestBody("/porder", "DELETE", porder);

        if (serverResponce == 'OK') {
            alert('Delete Successfully.... :)');

            refreshPurchaseOrderTable(); // Table reset
            formPorder.reset(); // Form reset
            refreshPurchaseOrderForm(); // Dynamic element reset


        } else {
            alert('Delete not completed, you have following error \n' + serverResponce);
        }

    }

}
//create  function for print customer record
const printPOrder = (ob, rowInd) => {

    //need to get full object
    const PorderPrint = ob;

    for (let i = 0; i < tablePorder.children[1].children.length; i++) {
        tablePorder.children[1].children[i].style.backgroundColor = 'white';
    }

    tablePorder.children[1].children[rowInd].style.backgroundColor = '#ffef96';

    tdCode.innerText = PorderPrint.code;
    tdSupplier.innerText = PorderPrint.supplier_id.name;
    tdReqdate.innerText = PorderPrint.require_date;
    tdTotal.innerText = PorderPrint.total_amount;
    tdStatus.innerText = PorderPrint.purchasestatus_id.name;

    const columns = [
        {property: getIngredientName, datatype: 'function'},
        {property: getUnitPrice, datatype: 'function'},
        {property: 'quantity', datatype: 'string'},
        {property: getLinePrice, datatype: 'function'}];

    //need to refresh inner table
    fillDataIntoInnerTablePrint(tablePrintPorderIng, PorderPrint.purchaseOrderHasIngredientList, columns, );

    $('#modalPrintPorder').modal('show');

}

const printPorderTableButton = () => {
    newTab = window.open();
    newTab.document.write(
        '<head><title>Print Purchase Order</title>' +
        '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
        'min.css">' +
        '</head>' +
        '<h2 style="margin-top: 100px">Customer Purchase Order</h2>' +
        printPorderTable.outerHTML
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
    refreshPorderTable();

    //need to hide modal
    $('#modalPrintPorder').modal('hide');
}



