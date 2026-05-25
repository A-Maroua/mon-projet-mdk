
export default async function Save_Report(context) {
    
    let oSwitchControlValue = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellSwitch0/#Value');
    let oSwitchControl = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellSwitch0');
    let oNoteControl = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellNote0');
    let oNote_value = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellNote0/#Value');
    if (oSwitchControlValue == false) {
        if (oNote_value == null || oNote_value == "" || oNote_value == undefined) {
            alert(true)
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action');
            oNoteControl.redraw();
        } else {
            alert(false)
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
            oNoteControl.redraw();
        }
        oSwitchControl.redraw();
    } else {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
        oSwitchControl.redraw();
    }
}
