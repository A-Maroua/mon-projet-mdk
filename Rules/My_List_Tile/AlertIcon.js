export default async function AlertIcon(context) {
    


    let binding = context.binding;


    if (binding) {
      let sStatus = binding.PStatus;
      if (sStatus == "Fait") {
        return "";
      }else {
        return "sap-icon://alert";
      }
    }
}
