import styles from "./Auth.module.css";
import { useNavigate } from "react-router-dom";

function LoginForm() {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Вход</h2>

            <input className={styles.input} placeholder="Почта" />
            <input className={styles.input} type="password" placeholder="Пароль" />

            <button
                className={styles.button}
                onClick={() => navigate("/")}
            >
                Войти
            </button>

            <div className={styles.link}>
                Нет аккаунта?{" "}
                <span
                    className={styles.linkAction}
                    onClick={() => navigate("/register")}
                >
                Зарегистрироваться
                </span>
            </div>
        </div>
    );
}

export default LoginForm;