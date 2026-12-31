import { createStore } from "redux";
import accountReducer from "./features/accounts/AccountSlice";


const store = createStore(accountReducer)


export default store;
