
export default async function StatusStyle(context) {

    let binding = context.binding;
    

    if (binding) {
      let sStatus = binding.PStatus;
      if (sStatus == "Fait") {
        return "statusDone";
      }if (sStatus == "Partiellement Fait") {
        return "statusPartlyDone";
      } else {
        return "statusNotDone";
      }
    }

}
