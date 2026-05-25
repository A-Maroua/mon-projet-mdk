
export default async function Pre_Actions_Save(context) {
    let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSegmentedControl1/#SelectedValue');
    let notif = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');

    if (oSegControl == "Avis/OT") {
        let notif_value = notif.getValue();
        let notif_len = notif_value.length;


        if (notif_value == null || notif_value == "" || notif_value == undefined || notif_len == 0) {
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action');
        } else if (notif_len < 10) {
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action');
            notif.redraw();
        } else if (notif_len > 12) {
            context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action');
        }

    }

    //context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action');

}
