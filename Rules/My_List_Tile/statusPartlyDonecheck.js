
export default async function statusPartlyDonecheck(context) {
  let binding = context.binding;

  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "";
    } if (sStatus == "Partiellement Fait") {
      return "sap-icon://accept";
    } else {
      return "";
    }
  }
}
