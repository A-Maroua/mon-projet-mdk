/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default async function SetValueDateFrom(context) {
    let current_date = new Date();
    return current_date.toISOString();
}
