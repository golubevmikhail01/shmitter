import {userReducer} from "./userReduser.js";
import {statsReducer} from "./statsReducer.js";

export const rootReducer = (state, action) => {
    return {
        user: userReducer(state.user, action),
        stats: statsReducer(state.stats, action)
    }
}