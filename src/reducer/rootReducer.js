import {userReducer} from "./userReduser.js";
import {statsReducer} from "./statsReducer.js";
import {combineReducers} from "redux";

export const rootReducer = combineReducers({
    user: userReducer,
    stats: statsReducer
})