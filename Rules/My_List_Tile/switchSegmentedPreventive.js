
export default async function switchSegmentedPreventive(context) {
    let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSegmentedControl1/#SelectedValue');
    let note = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');

    if (oSegControl == "Avis/OT") {
        note.setEditable(true);
    } else {
        note.setEditable(false);
    }
}