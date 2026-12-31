const initialState = {
  fullName: "",
  nationalId: "",
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

export default function accountReducer(state = initialState, action) {
  switch (action.type) {
    case "customer/create":
      return {
        ...state,
        ...action.payload,
      };
    case "customer/updateName":
      return { ...state, fullName: action.payload };
    case "amount/deposit":
      return { ...state, balance: state.balance + action.payload };
    case "amount/withdraw":
      if (action.payload > state.balance) return state;
      return { ...state, balance: state.balance - action.payload };
    case "amount/requestLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };
    case "amount/payBackLoan":
      if (state.loan === 0 || state.balance < state.loan) return state;
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    default:
      return state;
  }
}

export const createCustomer = (fullName, nationalId) => ({
  type: "customer/create",
  payload: { fullName, nationalId },
});
export const updateName = (fullName) => ({
  type:"customer/updateName",
  payload: fullName
})
export const deposit = (amount) => ({
  type: "amount/deposit",
  payload: amount,
});
export const withdraw = (amount) => ({
  type: "amount/withdraw",
  payload: amount,
});
export const requestLoan = (amount, purpose) => ({
  type: "amount/requestLoan",
  payload: { amount, purpose },
});
export const payBackLoan = () => ({ type: "amount/payBackLoan" });