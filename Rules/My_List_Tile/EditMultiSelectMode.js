
export default async function EditMultiSelectMode(context) {

    let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');
    let oOperationMode = OperationSection.getSelectionMode();
    // alert(oOperationMode);
    if(oOperationMode == "None"){
        OperationSection.setSelectionMode("Multiple");
    }else{
        OperationSection.setSelectionMode("None");
    }
  //  OperationSection.setSelectionMode("Multiple");
}
