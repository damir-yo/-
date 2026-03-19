import styles from "./SidebarInfoCard.module.css";

function SidebarInfoCard({ label, value }) {
    return (
        <div className={styles.card}>
            <div className={styles.label}>{label}</div>
            <div className={styles.value}>
                {value ? value : "—"}
            </div>
        </div>
    );
}

export default SidebarInfoCard;