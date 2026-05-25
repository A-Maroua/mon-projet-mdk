
export default async function statusDonecheck(context) {

  let binding = context.binding;


  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "sap-icon://accept";
    } if (sStatus == "Partiellement Fait") {
      return "";
    } else {
      return "";
    }
  }
}

