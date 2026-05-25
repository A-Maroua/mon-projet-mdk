
export default async function switchSegmentedCorrective(context) {
    let oSegControl = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSegmentedControl0/#SelectedValue');
    let note = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSimpleProperty0');

    if (oSegControl == "Avis/OT") {
        note.setEditable(true);
    } else {
        note.setEditable(false);
    }
}
