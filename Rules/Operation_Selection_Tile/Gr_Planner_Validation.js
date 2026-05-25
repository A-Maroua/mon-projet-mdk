
export default async function Gr_Planner_Validation(context) {
  let oGPlanValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3/#Value');
  let oControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3');
  let oControlDateFrom = context.evaluateTargetPath('#Page:Filters/#Control:FormCellDatePicker0');
  let oControlDateTo = context.evaluateTargetPath('#Page:Filters/#Control:FormCellDatePicker1');
  let oPostTechValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker2/#Value');
  let oPostTechControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker2');
  let oMonth = oControlDateFrom.getValue().getMonth() + 1
  let oPostRespValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker4/#Value');
  let oPostRespControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker4');
  
  
  oControlDateTo.getValue().setMonth(oMonth);
 


  if ((oGPlanValueControl == null || oGPlanValueControl == "" || oGPlanValueControl == undefined) && (oPostRespValueControl == null || oPostRespValueControl == "" || oPostRespValueControl == undefined)) {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action');
    oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
    oPostRespControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");

    oControl.redraw();
    oPostRespControl.redraw();
  } else {
    oControl.setValidationProperty('ValidationMessage', "");
    oPostRespControl.setValidationProperty('ValidationMessage', "");

    oControl.redraw();
    oPostRespControl.redraw();
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action');
  }

}
