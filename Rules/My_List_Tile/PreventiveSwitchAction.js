
export default async function PreventiveSwitchAction(context) {
    let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSwitch0/#Value');
    let note = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellNote0');
    if (oSegControl === true) {
        note.setEditable(true);
    } else if (oSegControl === false) {
        note.setEditable(false);
    }
}
