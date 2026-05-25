
export default async function LockOperations(context) {
    let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');

   if (OperationSection.getSelectedItems().length == 0) {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action');
    } else {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action');
    }
}
