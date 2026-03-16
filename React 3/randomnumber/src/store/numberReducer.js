const intialState = [];

const numberReducer = (state = intialState, action) => {
  switch (action.type) {
    case "GENERATE": {
      return [
        ...state,
        {
          id: Number(new Date()),
          value: action.payload,
        },
      ];
    }
    case "GENERATEPLUSTWO": {
      return state.map((ele) => {
        return { ...ele, value: ele.value + 2 };
      });
    }
    case "REMOVEALL": {
      return [];
    }
    case "INCREMENT": {
      return state.map((ele) => {
        if (ele.id === action.payload) {
          return { ...ele, value: ele.value + 1 };
        } else {
          return ele;
        }
      });
    }
    case "DECREMENT": {
      return state.map((ele) => {
        if (ele.id === action.payload) {
          return { ...ele, value: ele.value - 1 };
        } else {
          return ele;
        }
      });
    }
    case "REMOVESINGLE": {
      return state.filter((ele) => {
        return ele.id !== action.payload;
      });
    }
    default: {
      return state;
    }
  }
};
export default numberReducer;
