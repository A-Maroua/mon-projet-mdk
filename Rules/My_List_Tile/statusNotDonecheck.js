
export default async function statusNotDonecheck(context) {

  let binding = context.binding;


  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "";
    } if (sStatus == "Partiellement Fait") {
      return "";
    } else {
      return "sap-icon://accept";
    }
  }
}
