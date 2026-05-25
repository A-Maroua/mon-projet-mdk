
export default function SaveDetails(context) {

    let oControlSDate = context.evaluateTargetPath('#Page:Detail/#Control:FormCellDatePicker2');
    let oControlEDate = context.evaluateTargetPath('#Page:Detail/#Control:FormCellDatePicker1');

    if (oControlSDate.getValue().toISOString() == "9999-01-01T00:00:00.000Z" || oControlEDate.getValue().toISOString() == "9999-01-01T00:00:00.000Z") {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action');
    }else{
        
    }
}
