import UserMenu from "./UserMenu/UserMenu";
import styles from "./Header.module.css";

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.header_container}>
                <h1 className={styles.headline}>Awesome Kanban Board</h1>
                <UserMenu />
            </div>
        </header>
    );
}

export default Header;
