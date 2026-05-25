
export default function undefinedValidationcontrol(context) {

    let oControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');
    oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
    oControl.redraw();
}
