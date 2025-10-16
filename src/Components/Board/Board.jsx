import Column from "./Column/Column";
import styles from "./Board.module.css";

function Board({ columns, setColumns }) {
    return (
        <div className={styles.board_container}>
            <div className={styles.board}>
                {columns.map((column) => (
                    <Column
                        key={column.title}
                        title={column.title}
                        issues={column.issues}
                        columns={columns}
                        setColumns={setColumns}
                    />
                ))}
            </div>
        </div>
    );
}

export default Board;
