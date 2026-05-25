
export default async function Save_Time(context) {
    //context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action');

    let oSwitchControlValue = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSwitch0/#Value');
    let oSwitchControl = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSwitch0');
    let oNote_value = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSimpleProperty0/#Value');
    let oNoteControl = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSimpleProperty0');
    if (oSwitchControlValue == false) {
        if (oNote_value == null || oNote_value == "" || oNote_value == undefined || oNote_value == 0) {
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action');
            oNoteControl.redraw();
        } else {
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
            oNoteControl.redraw();
        }
        oSwitchControl.redraw();
    } else {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
        oSwitchControl.redraw();
    }
}
