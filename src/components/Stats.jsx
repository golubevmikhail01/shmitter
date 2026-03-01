import Avatar from "./Avatar.jsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";

const Stats = () => {
    const {user, stats, changeName, changeStats} = useContext(ShmitterContext);

    const increment = (field) => {
        changeStats((prev) => ({
            ...prev,
            [field]: prev[field] + 1,
        }));
    };

    const decrement = (field) => {
        changeStats((prev) => ({
            ...prev,
            [field]: prev[field] > 0 ? prev[field] - 1 : 0,
        }));
    };

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                <div className={'user-name'}
                     onContextMenu={(e) => {
                         const name = prompt('Enter new name').trim();
                         e.preventDefault()
                         changeName(name);
                     }}>
                    {user.name}
                </div>
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => increment('followers')}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        decrement('followers')
                    }}
                    style={{cursor: "pointer"}}
                >
                    Followers: {stats.followers}
                </div>
                <div
                    onClick={() => increment('following')}
                    onContextMenu={(e) => {
                        e.preventDefault()
                        decrement('following')
                    }}
                    style={{cursor: "pointer"}}
                >
                    Following: {stats.following}
                </div>
            </div>
        </div>
    );
};

export default Stats;