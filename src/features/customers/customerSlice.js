import { createSlice } from "@reduxjs/toolkit";

//REDUX IS VERY OPINIONATED
//WHEN PREPARE IN NOT INVOLVED, THIS IS THE FUNCTION EXPORTED
/* createCustomer(fullName, nationalID) {
    return {
      type: "customer/createCustomer",
      payload: { fullName, nationalID }
    };
  }
   */
/* 
// WHEN PREPARE IS INVOLVED, THIS IS THE FUNCTION EXPORTED
function createCustomer(fullName, nationalID) {
    const prepared = prepare(fullName, nationalID);
    return {
      type: "customer/createCustomer",
      ...prepared // merges { payload, meta, error } if provided
    };
  }
   */

const initialState = {
  fullName: "",
  nationalID: "",
  createdAt: "",
};

const customerSlice = createSlice({
  name: "customer",
  initialState: initialState,
  reducers: {
    createCustomer: {
      // same thing as prepare: function prepare(fullName, nationalId)
      prepare(fullName, nationalID) {
        return {
          // Generating ISO strings should be done in
          // a prepare function since it is a side effect
          // and reducers are pure functions. so even if
          // there were one arguement only and you think
          // you don't need a prepare fumction, do one
          // anyways
          payload: {
            fullName,
            nationalID,
            createdAt: new Date().toISOString(),
          },
        };
      },

      reducer(state, action) {
        state.fullName = action.payload.fullName;
        state.nationalID = action.payload.nationalID;
        state.createdAt = action.payload.createdAt;
      },
    },
    updateName(state, action) {
      state.fullName = action.payload;
    },
  },
});
console.log(customerSlice);
export const { createCustomer, updateName } = customerSlice.actions;
export default customerSlice.reducer;

/* export default function customerReducer(state = initialStateCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalID: action.payload.nationalID,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateName":
      return { ...state, fullName: action.payload };

    default:
      return state;
  }
} */

/* 
  store.dispatch({ type: "account/deposit", payload: 500 });
  
  store.dispatch({ type: "account/withdraw", payload: 200 });
  console.log(store.getState());
  store.dispatch({
    type: "account/requestLoan",
    payload: { amount: 1000, purpose: "buy a car" },
  });
  console.log(store.getState());
  
  store.dispatch({ type: "account/payLoan" });
  
  console.log(store.getState());
   */
/* 
export function createCustomer(fullName, nationalID) {
  return {
    type: "customer/createCustomer",
    payload: { fullName, nationalID, createdAt: new Date().toISOString() },
  };
}

export function updateName(fullName) {
  return { type: "account/updateName", payload: fullName };
} */
