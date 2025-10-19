import styles from "./Footer.module.css";

function Footer({ columns }) {
    const backlogColumn = columns.find((col) => col.title === "Backlog");
    const finishedColumn = columns.find((col) => col.title === "Finished");

    const activeCount = backlogColumn?.issues.length || 0;
    const finishedCount = finishedColumn?.issues.length || 0;

    return (
        <footer className={styles.footer}>
            <div className={styles.footer_container}>
                <div className={styles.tasks}>
                    <div>Active tasks: {activeCount}</div>
                    <div>Finished tasks: {finishedCount}</div>
                </div>
                <div className={styles.footer_name}>
                    Kanban board by Alekseev Aleksei, 2025
                </div>
            </div>
        </footer>
    );
}

export default Footer;
