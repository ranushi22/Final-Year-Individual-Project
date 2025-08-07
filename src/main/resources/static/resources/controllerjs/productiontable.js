window.addEventListener('load', () => {

    //module name in module table should be same
    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Production");
    //privilege object eka global kara hamathanama use karanna oneh nisa

    //tooltip unable
    $('[ data-bs-toggle="tooltip" ]').tooltip();

    //here calling the table refresh function when the browswer is loading
    refreshtableProduction();

    //refreshProductionForm();

    // productiondetails = new Object();

})


const refreshtableProduction = () => {
    //creating an array for store product  data list

    productiondetails = ajaxGetRequest("/production/findall");

    productionstatuses = ajaxGetRequest("/productionstatus/findall")

    //text -----> string,number,data
    //function -----> object,array,boolean
    //column count = object count
    const displayPropertyList = [
        {property: 'code', datatype: 'string'},
        {property: getCOrderCode, datatype: 'function'},
        {property: 'production_date', datatype: 'string'},
        {property: getProStatus, datatype: 'function'}
        //{ property: 'expire_date', datatype: 'string' }
    ];
    //call function fill data into table. this is an reusbale function

    //(tableId,dataList,displayPropertyList, refillfunction name, delete function name, print function name, buttonvisibility)
    fillDataIntoTableWithEdit(tableProductiontable, productiondetails, displayPropertyList, refillProductionForm);


    //edit button disable
    productiondetails.forEach((element, index) => {
        if (element.productionstatus_id.name == "Prepared") {
            if (userPrivilege.update) {
                tableProductiontable.children[1].children[index].children[5].children[0].disabled = "disabled";
            }
        }
    });

    //call jQuery data table
    $("#tableProductiontable").dataTable();

}


const getCOrderCode = (ob) => {
    return ob.customer_order_id.code;
}

const getProStatus = (rowOb) => {
    if (rowOb.productionstatus_id.name == 'Processing') {
        return '<p class="pending-status">' + rowOb.productionstatus_id.name + '</p>';

    }
    if (rowOb.productionstatus_id.name == 'Ongoing') {
        return '<p class="cancel-status">' + rowOb.productionstatus_id.name + '</p>';

    }
    if (rowOb.productionstatus_id.name == 'Prepared') {
        return '<p class="working-status">' + rowOb.productionstatus_id.name + '</p>';

    }
}

const refillProductionForm = (ob, rowind) => {
    $('#modalProductionAddForm').modal('show');

    production = JSON.parse(JSON.stringify(ob));
    oldproduction = JSON.parse(JSON.stringify(ob));

    // production = new Object();
    // oldproduction = null;
    //production.productionHasIngredientList = new Array();

    //production.customer_order_id = corder;
    dateProdate.value = production.production_date;
    dateProdate.disabled = true;
    dateProdate.style.border = "2px solid green";

    //object eeken illaganawa property ekai eyage type ekai
    corders = ajaxGetRequest("/corder/findall");
    fillDataIntoSelect(selectCustomerOrder, 'Select Corder', corders, 'code', production.customer_order_id.code);
    selectCustomerOrder.disabled = true;
    selectCustomerOrder.style.border = "2px solid green";
    // name ----> final property
    //final propert ekai display property ekai equal wenna oneh

    productionstatuses = ajaxGetRequest("/productionstatus/findall");
    fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', production.productionstatus_id.name);
    production.productionstatus_id = JSON.parse(selectProductionStatus.value)
    selectProductionStatus.style.border = "2px solid green";
    selectProductionStatus.disabled = false;

    const columns = [
        {property: getCakeName, datatype: 'function'},
        {property: 'quantity', datatype: 'string'}];

    //need to refresh inner table
    fillDataIntoInnerTable(innerTableone, production.customer_order_id.customerOrderHasCakeItemList, columns);


    //
    // for (const ingredinetOb of allIngredientList) {
    //     let extIndex = production.productionHasIngredientList.map(ingdob => ingdob.ingredient_id.id).indexOf(ingredinetOb.ingredient_id.id);
    //     if (extIndex != -1) {
    //         production.productionHasIngredientList[extIndex].required_qty = parseFloat(production.productionHasIngredientList[extIndex].required_qty) + parseFloat(ingredinetOb.qty);
    //     } else {
    //         let ingregirent = new Object();
    //         ingregirent.ingredient_id = ingredinetOb.ingredient_id;
    //         ingregirent.required_qty = parseFloat(ingredinetOb.qty);
    //         ingregirent.available_qty = 0;
    //         production.productionHasIngredientList.push(ingregirent);
    //     }
    // }
    //
    // for (const proIn of production.productionHasIngredientList) {
    //     let ingredeintInventory = ajaxGetRequest("/inventory/listbyingredient/" + proIn.ingredient_id.id);
    //     if (ingredeintInventory != "") {
    //         proIn.available_qty = ingredeintInventory.available_quantity;
    //     }
    //
    // }
    //
    //
    // const columnsi = [
    //     {property: getIngredientName, datatype: 'function'},
    //     {property: 'required_qty', datatype: 'string'},
    //     {property: 'available_qty', datatype: 'string'}];
    //
    // //need to refresh inner table
    // fillDataIntoInnerTable(innerTabletwo, production.productionHasIngredientList, columnsi, innerEdit, innerDelete, false);

    //let status = true;
    // for (const phi in production.productionHasIngredientList) {
    //     if (parseFloat(production.productionHasIngredientList[phi].required_qty) <= parseFloat(production.productionHasIngredientList[phi].available_qty)) {
    //         innerTabletwo.children[1].children[phi].style.backgroundColor = "green";
    //     } else {
    //         innerTabletwo.children[1].children[phi].style.backgroundColor = "red";
    //         status = false;
    //     }
    // }

    // if (status) {
    //     fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', "Processing");
    //     buttonUpdate.disabled = false;
    // } else {
    //     fillDataIntoSelect(selectProductionStatus, 'Select status', productionstatuses, 'name', "Ongoing");
    //     buttonUpdate.disabled = true;
    // }
    // production.productionstatus_id = JSON.parse(selectProductionStatus.value)
}

const getCakeName = (ob) => {
    return ob.cake_item_id.name;
}

const buttonProductionUpdate = () => {
    console.log("update");
    console.log(production);
    console.log(oldproduction);

    //user confiramtion
    let userConfirm = confirm("Are you sure to update following production........!"); //following changes...
    if (userConfirm) {
        //call put service is checked if its true

        let serverResponce = ajaxRequestBody("/production", "PUT", production)
        //check put serviceresponse

        if (serverResponce == "OK") {
            alert("Update Successfully.....!");

            refreshtableProduction(); // Table reset
            //formProduction.reset(); // Form reset
            // Dynamic element reset
            //need to hide modal
            $('#modalProductionAddForm').modal('hide');

        } else {
            alert("Fail to update changes....! \n" + serverResponce);
        }
    }


}


