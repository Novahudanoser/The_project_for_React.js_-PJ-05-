import Task from "../Task/Task";
import AddCardButton from "../AddCardButton/AddCardButton";

import styles from "./Column.module.css";

function Column({ title, issues, columns, setColumns }) {
    return (
        <div className={styles.column}>
            <h2 className={styles.title}>{title}</h2>
            <ul className={styles.list}>
                {issues.map((issue) => (
                    <Task key={issue.id} id={issue.id} name={issue.name} />
                ))}
            </ul>
            {
                <AddCardButton
                    columnTitle={title}
                    columns={columns}
                    setColumns={setColumns}
                />
            }
        </div>
    );
}

export default Column;
