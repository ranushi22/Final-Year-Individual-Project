window.addEventListener('load', () => {

    //module name in module table should be same
    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Production");
    //privilege object eka global kara hamathanama use karanna oneh nissa


    //tooltip unable
    $('[ data-bs-toggle="tooltip" ]').tooltip();

    //here calling the refresh function when the browswer is loading
    refreshProductionTable();

    refreshProductionForm();

});

const refreshProductionTable = () => {

    corders = ajaxGetRequest("/corder/listconfirmed");

    const displayProperty = [
        {property: 'code', datatype: 'string'},
        {property: getCustomername, datatype: 'function'},
        {property: 'required_date', datatype: 'string'},
        {property: getCake, datatype: 'function'},
        {property: 'total_amount', datatype: 'string'},
        {property: getDelivery, datatype: 'function'},
        {property: getCOrderStatus, datatype: 'function'}];


    //call function fill data into table. this is an reusbale function

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility, privilegeOb);
    fillDataIntoTableWithEdit(tableCOrder, corders, displayProperty, refillProductionForm);


    //link for table search and sort item
    $("#tableCOrder").dataTable();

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

    if (rowOb.customerorderstatus_id.name == 'Processing') {
        return '<p class="pending-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Prepared') {
        return '<p class="prep-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
    if (rowOb.customerorderstatus_id.name == 'Confirmed') {
        return '<p class="confirm-status">' + rowOb.customerorderstatus_id.name + '</p>';

    }
}

// const getCustomerOrder = (ob) => {
//     return ob.customer_order_id.code;
// }
// const getProductionStatus = (ob) => {
//     if (ob.production_status_id.name == 'Processing') {
//         return '<p class = "processing-status">' + ob.production_status_id.name + '</p>';
//     }
//     if (ob.production_status_id.name == 'Ongoing') {
//         return '<p class = "ongoing-status">' + ob.production_status_id.name + '</p>';
//     }
//     if (ob.production_status_id.name == 'Deleted') {
//         return '<p class = "delete-status">' + ob.production_status_id.name + '</p>';
//     }
// }

// form Refresh Function
const refreshProductionForm = () => {
    // by creating an object its easy to connect the datas directly with backend
    production = {};
    oldproduction = null;      //update color change eka thiyana nisa

    production.productionHasIngredientList = [];

    corders = ajaxGetRequest("/corder/findallpending");
    fillDataIntoSelect(selectCustomerOrder, "Select Corder", corders, "code");
    selectCustomerOrder.disabled = true;

    productionstatuses = ajaxGetRequest("/productionstatus/findall");
    fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name');
    //production.production_status_id = JSON.parse(selectProductionStatus.value);
    selectProductionStatus.style.border = "2px solid green"

    //need to empty all static elements
    datePrdate.value = '';
    textNote.value = '';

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

    datePrdate.min = currentDate.getFullYear() + '-' + minMonth + '-' + minDay;

    maxDate.setDate(maxDate.getDate() + 30);

    let maxMonth = maxDate.getMonth() + 1;
    if (maxMonth < 10) {
        maxMonth = '0' + maxMonth;
    }

    let maxDay = maxDate.getDate();
    if (maxDay < 10) {
        maxDay = '0' + maxDay;
    }

    datePrdate.max = maxDate.getFullYear() + '-' + maxMonth + '-' + maxDay;


    //need to set default color
    selectCustomerOrder.style.border = '1px solid #dee2e6';
    selectProductionStatus.style.border = '1px solid #dee2e6';
    datePrdate.style.border = '1px solid #dee2e6';
    dateProdate.style.border = '1px solid #dee2e6';
    textNote.style.border = '1px solid #dee2e6';


    //
    // //call refresh inner table 1
    // refreshInnerTableOne();
    //
    // //call refresh inner table 1
    // refreshInnerTableTwo();

}

// const refreshInnerTableOne = () => {
//
//     corders = ajaxGetRequest("/cakeitem/findall");
//
// }
//
// const refreshInnerTableTwo = () => {
//
//
// }


// function for edit customer record
const refillProductionForm = (ob, rowind) => {
    $('#modalProductionAddForm').modal('show');

    corder = JSON.parse(JSON.stringify(ob));
    oldcorder = JSON.parse(JSON.stringify(ob));

    production = new Object();
    oldproduction = null;
    production.productionHasIngredientList = new Array();

    production.customer_order_id = corder;
    datePrdate.value = corder.required_date;
    datePrdate.disabled = true;
    datePrdate.style.border = "2px solid green";

//     // Get current date
//     const today = new Date();
//
// // Format current date
//     const yyyy = today.getFullYear();
//     const mm = String(today.getMonth() + 1).padStart(2, '0');
//     const dd = String(today.getDate()).padStart(2, '0');
//     const formattedToday = `${yyyy}-${mm}-${dd}`;
//
// // Get date 3 days before
//     const pastDate = new Date();
//     pastDate.setDate(today.getDate() - 3);
//
//     const pastYyyy = pastDate.getFullYear();
//     const pastMm = String(pastDate.getMonth() + 1).padStart(2, '0');
//     const pastDd = String(pastDate.getDate()).padStart(2, '0');
//     const formattedPast = `${pastYyyy}-${pastMm}-${pastDd}`;
//
// // Set values to your input field (example)
//     dateProdate.value = formattedToday;
//     dateProdate.min = formattedPast;  // Optional: limit to 3 days ago as min date
//     dateProdate.max = formattedToday; // Optional: restrict selection to today

    //dateProdate.value = production.production_date;
    // dateProdate.value = new Date();
    // dateProdate.disabled = false;
    // dateProdate.style.border = "2px solid green";

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');

    const formattedToday = `${yyyy}-${mm}-${dd}`;

    dateProdate.value = formattedToday;      // set current date
    dateProdate.disabled = true;            // disable editing
    dateProdate.style.border = "2px solid green";  // optional styling

    //object eeken illaganawa property ekai eyage type ekai
    fillDataIntoSelect(selectCustomerOrder, 'Select Corder', corders, 'code', corder.code);
    selectCustomerOrder.disabled = true;
    selectCustomerOrder.style.border = "2px solid green";
    // name ----> final property
    //final propert ekai display property ekai equal wenna oneh

    productionstatuses = ajaxGetRequest("/productionstatus/findall");
    fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', "Processing");
    production.productionstatus_id = JSON.parse(selectProductionStatus.value)
    selectProductionStatus.style.border = "2px solid green";
    selectProductionStatus.disabled = true;

    const columns = [
        {property: getCakeName, datatype: 'function'},
        {property: 'quantity', datatype: 'string'}];

    //need to refresh inner table
    fillDataIntoInnerTable(innerTableone, corder.customerOrderHasCakeItemList, columns, innerEdit, innerDelete, false);

    let allIngredientList = [];
    for (const coCI of corder.customerOrderHasCakeItemList) {
        for (const ciHi of coCI.cake_item_id.cakeItemHasIngredientList) {
            let allingregirent = new Object();
            allingregirent.qty = parseFloat(ciHi.quantity) * parseFloat(coCI.quantity);
            allingregirent.ingredient_id = ciHi.ingredient_id;
            allIngredientList.push(allingregirent);
        }
    }

    for (const ingredinetOb of allIngredientList) {
        let extIndex = production.productionHasIngredientList.map(ingdob => ingdob.ingredient_id.id).indexOf(ingredinetOb.ingredient_id.id);
        if (extIndex != -1) {
            production.productionHasIngredientList[extIndex].required_qty = parseFloat(production.productionHasIngredientList[extIndex].required_qty) + parseFloat(ingredinetOb.qty);
        } else {
            let ingregirent = new Object();
            ingregirent.ingredient_id = ingredinetOb.ingredient_id;
            ingregirent.required_qty = parseFloat(ingredinetOb.qty);
            ingregirent.available_qty = 0;
            production.productionHasIngredientList.push(ingregirent);
        }
    }

    for (const proIn of production.productionHasIngredientList) {
        let ingredeintInventory = ajaxGetRequest("/inventory/listbyingredient/" + proIn.ingredient_id.id);
        if (ingredeintInventory != "") {
            proIn.available_qty = ingredeintInventory.available_quantity;
        }

    }


    const columnsi = [
        {property: getIngredientName, datatype: 'function'},
        {property: 'required_qty', datatype: 'string'},
        {property: 'available_qty', datatype: 'string'}];

    //need to refresh inner table
    fillDataIntoInnerTablePrint(innerTabletwo, production.productionHasIngredientList, columnsi);

    let status = true;
    for (const phi in production.productionHasIngredientList) {
        if (parseFloat(production.productionHasIngredientList[phi].required_qty) <= parseFloat(production.productionHasIngredientList[phi].available_qty)) {
            innerTabletwo.children[1].children[phi].style.backgroundColor = "green";
            innerTabletwo.children[1].children[phi].style.color = "white";
        } else {
            innerTabletwo.children[1].children[phi].style.backgroundColor = "red";
            innerTabletwo.children[1].children[phi].style.color = "white";
            status = false;

        }
    }

    // let status = true;
    //
    // for (const phi in production.productionHasIngredientList) {
    //     const requiredQty = parseFloat(production.productionHasIngredientList[phi].required_qty);
    //     const availableQty = parseFloat(production.productionHasIngredientList[phi].available_qty);
    //
    //     const row = innerTabletwo.children[1].children[phi]; // <tr>
    //
    //     if (requiredQty <= availableQty) {
    //         row.style.backgroundColor = "green";
    //         row.style.color = "white";
    //
    //     } else {
    //         row.style.backgroundColor = "red";
    //         row.style.color = "white";
    //         status = false;
    //
    //         // Choose a specific cell to place the button (e.g., last cell)
    //         //let targetCell = row.lastElementChild;
    //
    //         // Clear existing content (optional)
    //         //targetCell.innerHTML = "";
    //
    //         // Create button
    //         const btn = document.createElement("button");
    //         btn.type = "button";
    //         btn.textContent = "ADD IRN";
    //         btn.className = "btn btn-warning btn-sm"; // Bootstrap-style
    //
    //         // Add action to button
    //         btn.onclick = function () {
    //             window.location.href = "/ingredientrn"; // Navigate to IRN page
    //         };
    //
    //         // Append button to the cell
    //      //   targetCell.appendChild(btn);
    //     }
    // }

    if (status) {
        fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', "Processing");
        buttonUpdate.disabled = false;
    } else {
        fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', "Ongoing");
        buttonUpdate.disabled = true;
    }
    production.productionstatus_id = JSON.parse(selectProductionStatus.value)
}

const innerEdit = () => {
}
const innerDelete = () => {
}
const getCakeName = (ob) => {
    return ob.cake_item_id.name;
}

const getIngredientName = (ob) => {
    return ob.ingredient_id.name;
}

// //define function for check form updates
// const checkFormUpdate = () => {
//     let updates = "";
//     //changes apply wenne porder ekata. propertyname != Oldemployee.propertyname
//
//     if (production.production_date != oldproduction.production_date) {
//         updates = updates + "Production Date is Changed \n";
//     }
//
//     if (production.productionstatus_id.name != oldproduction.productionstatus_id.name) {
//         updates = updates + "Production Status is changed \n";
//     }
//
//     return updates;
//
// }

//define function for porder record
const buttonProductionUpdate = () => {
    console.log("update");
    console.log(production);
    console.log(oldproduction);

    //user confiramtion
    let userConfirm = confirm("Are you sure to Add following production........!"); //following changes...
    if (userConfirm) {
        //call put service is checked if its true

        let serverResponce = ajaxRequestBody("/production", "POST", production)
        //check put serviceresponse

        if (serverResponce == "OK") {
            alert("Update Successfully.....!");

            refreshProductionTable(); // Table reset
            //formProduction.reset(); // Form reset
            //refreshProductionForm(); // Dynamic element reset
            //need to hide modal
            $('#modalProductionAddForm').modal('hide');

        } else {
            alert("Fail to update changes....! \n" + serverResponce);
        }
    }


}

// here if we use the elemet the size of the data is high also if we use an id as obid it will be array its hard to catch in an order so its better to use index of a row
// const deleteProduction = (ob, rowIndex) => {
//     production = ob;
//     // const userConfirm = confirm('Are You Sure to delete the following Customer details \n'+ customers[rowindex].firstName);
//     const userConfirm = confirm('Are You Sure To Delete Following Production...? \n'
//         + '\n Production code is : ' + production.code);
//
//     if (userConfirm) {
//         //call delete services
//         let serverResponce = ajaxRequestBody("/production", "DELETE", porder);
//
//         if (serverResponce == 'OK') {
//             alert('Delete Successfully.... :)');
//
//             refreshProductionTable(); // Table reset
//             formProduction.reset(); // Form reset
//             refreshProductionForm(); // Dynamic element reset
//
//
//         } else {
//             alert('Delete not completed, you have following error \n' + serverResponce);
//         }
//
//     }
//
// }
