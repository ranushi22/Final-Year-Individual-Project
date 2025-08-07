const generateReport = () => {

    //generate table
    let dataList = ajaxGetRequest("/reportpayment/bysdedtype?startdate=" + dateStartDate.value + "&enddate=" + dateEndDate.value + "&type=" + selectType.value);

    let reportDataList = new Array();
    let label = new Array();
    let data = new Array();

    for (const index in dataList) {
        let object = new Object();
        object.type = dataList[index][0];
        object.amount = dataList[index][1];
        reportDataList.push(object);

        label.push(dataList[index][0]);
        data.push(dataList[index][1]);

    }

    const displayProperty = [
        { property: "type", datatype: "string" },
        { property: "amount", datatype: "string" },
    ];

    //call
    fillDataIntoReportTable(tableReportPayment, reportDataList,  displayProperty)

    console.log(data);
    console.log(label);

    colorArray = new Array();
    for (let index = 0; index < reportDataList.length; index++) {
        colorArray.push(getRandomColor());
    }

    //refresh chart with data
    const ctx = document.getElementById('myChart');

    if(Chart.getChart("myChart") != undefined)
        Chart.getChart("myChart").destroy();

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: label,
            datasets: [{
                label: '',
                data: data,
                borderWidth: 1,
                backgroundColor : colorArray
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

    const ctx = document.getElementById('myChart');
    let newWindow = window.open();
    let printView = "<head> <title>House of Cakes : HOC Payment Report Print</title><link" +
        "rel='stylesheet' href='../resources/bootstrap-5.3.2/css/bootstrap.min.css'></head>" +
        "<body> "+" <h1> Payment Report </h1><br>" +
        "<div class='row'>" +
        "<div class='col-6'>"+tableReportPayment.outerHTML+"</div>" +
        "<div class='col-6'><img src='" + ctx.toDataURL() +"'/> </div>" +
        "</div></body>";
    newWindow.document.write(printView);


    // mili second 500k poddak wait wela display wenna thiyana content eka load unata passe print
    // eka open wena eka
    setTimeout(() =>{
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