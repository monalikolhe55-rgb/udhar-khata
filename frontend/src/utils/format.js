export const formatMoney = (amount) =>
  "₹" + Number(amount || 0).toLocaleString("en-IN");