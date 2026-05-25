
export default async function SetValueDateTo(context) {

    let current_date = new Date();
    let oMonth = current_date.getMonth() + 1;
    current_date.setMonth(oMonth);
    return current_date.toISOString();

}
