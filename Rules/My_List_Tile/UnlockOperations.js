
export default async function UnlockOperations(context) {
    let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');

    if (OperationSection.getSelectedItems().length == 0) {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action');
    } else {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action');
    }
}
