import { Link } from "react-router-dom";
import styles from "./Task.module.css";

function Task({ id, name }) {
    return (
        <li className={styles.task}>
            <Link to={`/tasks/${id}`}>{name}</Link>
        </li>
    );
}

export default Task;
