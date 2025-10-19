import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./TaskPage.module.css";

function TaskPage() {
    const { taskId } = useParams();
    const navigate = useNavigate();

    const [task, setTask] = useState(null);
    const [description, setDescription] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("kanbanData")) || [];
        const allTasks = data.flatMap((column) => column.issues);
        const currentTask = allTasks.find((task) => task.id === taskId);
        setTask(currentTask || null);
        setDescription(currentTask?.description || "");
    }, [taskId]);

    const handleBack = () => navigate("/");

    const handleSaveDescription = () => {
        if (!task) return;
        const data = JSON.parse(localStorage.getItem("kanbanData")) || [];
        const updatedData = data.map((column) => ({
            ...column,
            issues: column.issues.map((issue) =>
                issue.id === taskId ? { ...issue, description } : issue
            ),
        }));
        localStorage.setItem("kanbanData", JSON.stringify(updatedData));
        setIsEditing(false);
    };

    if (!task) {
        return (
            <div className={styles.wrapper}>
                <button className={styles.close} onClick={handleBack}>
                    ×
                </button>
                <p>Task not found.</p>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <button className={styles.close} onClick={handleBack}>
                ×
            </button>

            <h2 className={styles.title}>{task.name}</h2>

            {isEditing ? (
                <div className={styles.editBlock}>
                    <textarea
                        className={styles.textarea}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter description"
                    />
                    <button
                        className={styles.saveBtn}
                        onClick={handleSaveDescription}
                    >
                        Save the description
                    </button>
                </div>
            ) : (
                <div className={styles.descriptionBlock}>
                    <p
                        className={styles.description}
                        onClick={() => setIsEditing(true)}
                    >
                        {description
                            ? description
                            : "This task has no description. Click on this text to add a description."}
                    </p>
                </div>
            )}
        </div>
    );
}

export default TaskPage;