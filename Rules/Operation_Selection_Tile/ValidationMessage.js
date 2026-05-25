
export default async function ValidationMessage(context) {
    let oControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3');
    oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
    oControl.redraw();
}
