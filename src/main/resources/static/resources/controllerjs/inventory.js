window.addEventListener('load', () => {

    //module name in module table should be same
    userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/Ingredient");
    //privilege object eka global kara hamathanama use karanna oneh nissa

    //tooltip unable
    $('[ data-bs-toggle="tooltip" ]').tooltip();

    //here calling the table refresh function when the browswer is loading
    refreshtableInventory();

})


const refreshtableInventory = () => {
    //creating an array for store product  data list

    inventorydetails = ajaxGetRequest("/inventory/findall");

    //text -----> string,number,data
    //function -----> object,array,boolean
    //column count = object count
    const displayPropertyList = [
        {property: getIngredientName, datatype: 'function'},
        {property: 'available_quantity', datatype: 'string'},
        {property: 'total_quantity', datatype: 'string'}
        //{ property: 'expire_date', datatype: 'string' }
    ];
    //call function fill data into table. this is an reusbale function

    //(tableId,dataList,displayPropertyList, refillfunction name, delete function name, print function name, buttonvisibility)
    fillDataIntoTable(tableInventory, inventorydetails, displayPropertyList, refillInventory, deleteInventory, PrintInventory, false, userPrivilege);


    //link for table search and sort item
    $("#tableInventory").dataTable();

}


const getIngredientName = (ob) => {

    return ob.ingredient_id.name;

}

const refillInventory = () => {
}
const deleteInventory = () => {
}
const PrintInventory = () => {
}
// const printStockDetails = (ob,rowIndex) => {
//     //need to get full object of a row
//     const stockDetailPrint = ob;
//
//     //tableid.1th child ge length eka ganawa
//     for (let i = 0; i < tableStockDetail.children[1].children.length; i++) {
//         tableStockDetail.children[1].children[i].style.backgroundColor = 'white';
//     }
// //tableid
//     tableStockDetail.children[1].children[rowIndex].style.backgroundColor = 'pink';
//
//     tdIngredient.innerText = stockDetailPrint.ingredient_id.ingredientname;
//     tdAvailableQuantity.innerText = stockDetailPrint.available_quantity;
//     tdTotalQuantity.innerText = stockDetailPrint.total_quantity;
//     tdExpDate.innerText = stockDetailPrint.expire_date;
//
//
//     $('#modalPrintStockDetails').modal('show');
//
// //need to refresh table
// //refreshEmployeeTable();
// }
//
// const PrintStockDetailsTableButton = () => {
//     newTab = window.open();
//     newTab.document.write(
//         '<head><title>Print Stock Details</title>' +
//         '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
//         'min.css">'+
//         '</head>' +
//         '<h2 style="margin-top: 100px">Stock Details</h2>' +
//         tableStockDetail.outerHTML
//     );
//
//     // This is a time interval - anith paththa open wela mili second 1000k giyata passe thamai
//     // function eka athula execute wenne
//     // time out handler function eka run wenne mili second gana giyata passe
//     setInterval(
//         function () {
//             newTab.print();
//         } , 1000
//     )
//
//     //need to refresh table and form
//     refreshtableStockDetailTable();
//
//     //need to hide modal
//     $('#modalPrintStockDetails').modal('hide');
// }
//
// //create function for print employee table
// const printStockDetailsFullTable = () => {
//     const newTab = window.open();
//     newTab.document.write(
//         '<head><title>Print Stock Details</title>' +
//         ' <script src="\script\jQuery.js"></script>' +
//         '<link rel="stylesheet" href="resources/bootstrap-5.3.2/css/bootstrap.' +
//         'min.css">'+
//         '</head>' +
//         '<h2 style="margin-top: 100px">Stock Details</h2>' +
//         tableStockDetail.outerHTML +
//         '<script>$(".modify-button").css("display","none")</script>'
//
//     );
//
//     // This is a time interval - anith paththa open wela mili second 1000k giyata passe thamai
//     // function eka athula execute wenne
//     // time out handler function eka run wenne mili second gana giyata passe
//     setInterval(
//         function () {
//             newTab.print();
//         } , 1000
//     )
//
// }
//

