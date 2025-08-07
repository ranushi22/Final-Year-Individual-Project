// //Access Browser onload event
// window.addEventListener('load', () => {
//
//     userPrivilege = ajaxGetRequest("/privilege/bylogedusermodule/reportdatapordering");
//
//
// });

const generateReport = () => {
    porderIng = ajaxGetRequest("/reportdatapordering?startdate=" + dteStartDate.value + "&enddate=" + dteEndDate.value);
    //porderIng = ajaxGetRequest("/reportdatapordering");
    refreshPorderTable();
}

// const clearChart = () => {
//     if (mychartView != undefined) {
//         mychartView.clear();
//     }
// }

//create function for refresh table record
const refreshPorderTable = () => {


    // object count == table column count
    // string - number / string / date
    // function - object / array / boolean
    const displayProperty = [
        {property: 'name', datatype: 'string'},
        {property: 'quantity', datatype: 'string'}];

    //call fill data into table function
    //fillDataIntoTable(tableId, dataList, display property list ,
    //refillFunctionname, deletefunctionname, printfunctionname, buttonvisibility);
    fillDataIntoReportTable(tablePorderIngReport, porderIng, displayProperty);

    labelArray = new Array();
    dataArray = new Array();
    porderIng.forEach(poing => {
        labelArray.push(poing.name);
        dataArray.push(poing.quantity);
    });

    colorArray = new Array();
    for (let index = 0; index < porderIng.length; index++) {
        colorArray.push(getRandomColor());
    }

    //refresh chart with data
    const ctx = document.getElementById('myChart');


    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labelArray,
            datasets: [{
                label: '',
                data: dataArray,
                borderWidth: 1,
                backgroundColor: colorArray
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

}

const printChart = () => {

    //viewChart.src = mychartView.toBase64Image();
    const ctx = document.getElementById('myChart');
    let newWindow = window.open();

    //newWindow.document.write(viewChart.outerHTML + tablePorderIngReport.outerHTML + "<script>viewChart.style.ctx.removeProperty('display');</script>")

    let printView = "<head> <title>House of Cakes : HOC</title><link" +
        "rel='stylesheet' href='../resources/bootstrap-5.3.2/css/bootstrap.min.css'></head>" +
        "<body> "+" <h1> Purchase Order Report </h1><br>" +
        "<div class='row'>" +
        "<div class='col-6'>"+ tablePorderIngReport.outerHTML+"</div>" +
        "<div class='col-6'><img src='" + ctx.toDataURL() +"'/> </div>" +
        "</div></body>";
    newWindow.document.write(printView);

    // mili second 500k poddak wait wela display wenna thiyana content eka load unata passe print
    // eka open wena eka
    setTimeout(function () {
        newWindow.stop();
        newWindow.print();
        newWindow.close();
    },500)
}

function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}























