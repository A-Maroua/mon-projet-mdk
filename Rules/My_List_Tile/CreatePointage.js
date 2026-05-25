
export default function CreatePointage(context) {
    let oControl = context.evaluateTargetPath('#Page:Pointage_create/#Control:FormCellSimpleProperty4');
    let oControlValue = oControl.getValue();
    if (oControlValue > 24) {
        oControl.setValidationProperty('ValidationMessage', "Il faut saisir une valeur inférieur à 24 h");
        //  oControl.setValue(24);  
        oControl.redraw();
    } else {
        oControl.setValidationProperty('ValidationMessage', "");
        oControl.redraw();
        context.executeAction("/Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action");
    }
}
