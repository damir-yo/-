import styles from "./SidebarButton.module.css";

function SidebarButton({ text, onClick, active = false, variant = "default" }) {
    return (
        <button
            onClick={onClick}
            className={`
        ${styles.button}
        ${active ? styles.active : ""}
        ${variant === "danger" ? styles.danger : ""}
      `}
        >
            {text}
        </button>
    );
}

export default SidebarButton;