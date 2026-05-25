
export default async function SousOpStatusIconStyle(context) {
        

    let binding = context.binding;


    if (binding) {
      let sStatus = binding.status;
      if (sStatus == "done") {
        return "icon-done";
      }else  if (sStatus == "Partially done") {
        return "icon-partially-done";
      }else {
        return "icon-not-done";
      }
    }
}
