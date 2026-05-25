
export default async function StyeStartDate(context) {
    var today = new Date().toISOString();
    var todaystring = toString(today);
    let binding = context.binding;
    if (binding) {
      let DateStatus = binding.Tag;
      if (DateStatus <= todaystring) {
        return "date";
      } 
    }
}
