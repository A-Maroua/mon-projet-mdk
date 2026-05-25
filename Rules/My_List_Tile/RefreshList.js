
export default function RefreshList(context) {
    /* let SectionTable = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:SectionObjectTable1');
     SectionTable.redraw();*/
    /*    let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable1');
        OperationSection.redraw();*/

    let container = context.getPageProxy().getControl('SectionedTable0');
    container.redraw();
}