import {CHANGE_AVATAR, CHANGE_NAME} from "../actions/userActions.js";

export const userReducer = (state = {}, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...state, avatar: action.payload}
        case CHANGE_NAME:
            return {...state, name: action.payload}
        default:
            return state;
    }
}