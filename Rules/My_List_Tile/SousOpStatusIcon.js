
export default async function SousOpStatusIcon(context) {
    

    let binding = context.binding;


    if (binding) {
      let sStatus = binding.status;
      if (sStatus == "done") {
        return "sap-icon://activity-2";
      }else  if (sStatus == "Partially done") {
        return "sap-icon://activity-assigned-to-goal";
      }else {
        return "sap-icon://add-activity";
      }
    }
}
