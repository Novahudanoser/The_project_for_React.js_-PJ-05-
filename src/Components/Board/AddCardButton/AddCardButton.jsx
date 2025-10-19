import { useState } from "react";
import styles from "./AddCardButton.module.css";

const columnOrder = ["Backlog", "Ready", "In Progress", "Finished"];

function AddCardButton({ columnTitle, columns, setColumns }) {
    const [isAdding, setIsAdding] = useState(false);
    const [taskName, setTaskName] = useState("");
    const [selectedTaskId, setSelectedTaskId] = useState("");

    const isBacklog = columnTitle === "Backlog";
    const currentIndex = columnOrder.indexOf(columnTitle);
    const previousColumn =
        currentIndex > 0 ? columnOrder[currentIndex - 1] : null;
    const previousTasks =
        previousColumn &&
        columns.find((col) => col.title === previousColumn)?.issues;

    const handleAddClick = () => {
        setIsAdding(true);
    };

    const handleSubmit = () => {
        if (isBacklog) {
            if (!taskName.trim()) return;

            const newTask = {
                id: Date.now().toString(),
                name: taskName,
                description: "",
            };

            const updatedColumns = columns.map((col) =>
                col.title === columnTitle
                    ? { ...col, issues: [...col.issues, newTask] }
                    : col
            );

            setColumns(updatedColumns);
            setTaskName("");
            setIsAdding(false);
        } else {
            if (!selectedTaskId) return;

            const taskToMove = previousTasks.find(
                (t) => t.id === selectedTaskId
            );

            const updatedColumns = columns.map((col) => {
                if (col.title === previousColumn) {
                    return {
                        ...col,
                        issues: col.issues.filter(
                            (t) => t.id !== selectedTaskId
                        ),
                    };
                }
                if (col.title === columnTitle) {
                    return {
                        ...col,
                        issues: [...col.issues, taskToMove],
                    };
                }
                return col;
            });

            setColumns(updatedColumns);
            setSelectedTaskId("");
            setIsAdding(false);
        }
    };

    const isButtonDisabled =
        !isBacklog && (!previousTasks || previousTasks.length === 0);

    return (
        <div className={styles.container}>
            {isAdding ? (
                <>
                    {isBacklog ? (
                        <>
                            <input
                                type="text"
                                value={taskName}
                                onChange={(e) => setTaskName(e.target.value)}
                                placeholder="New task title..."
                                className={styles.input}
                            />
                            <button
                                className={styles.submit}
                                onClick={handleSubmit}
                            >
                                Submit
                            </button>
                        </>
                    ) : (
                        <>
                            <select
                                className={styles.select}
                                value={selectedTaskId}
                                onChange={(e) =>
                                    setSelectedTaskId(e.target.value)
                                }
                            >
                                <option value="">Select task</option>
                                {previousTasks.map((task) => (
                                    <option key={task.id} value={task.id}>
                                        {task.name}
                                    </option>
                                ))}
                            </select>
                            <button
                                className={styles.submit}
                                onClick={handleSubmit}
                            >
                                Submit
                            </button>
                        </>
                    )}
                </>
            ) : (
                <button
                    className={isButtonDisabled ? styles.disabled : styles.add}
                    onClick={handleAddClick}
                    disabled={isButtonDisabled}
                >
                    + Add card
                </button>
            )}
        </div>
    );
}

export default AddCardButton;
