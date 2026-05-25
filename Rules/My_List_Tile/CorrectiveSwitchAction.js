
export default async function CorrectiveSwitchAction(context) {
    let oSegControl = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSwitch0/#Value');
    let note = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellNote');
    if (oSegControl === false) {
        note.setEditable(false);
    } else if (oSegControl === true) {
        note.setEditable(true);
    }
}
