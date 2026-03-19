import styles from "./Auth.module.css";
import { useNavigate } from "react-router-dom";

function RegisterForm() {
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Регистрация</h2>

            <input className={styles.input} placeholder="Фамилия" />
            <input className={styles.input} placeholder="Имя" />
            <input className={styles.input} placeholder="Отчество" />
            <input className={styles.input} placeholder="Почта" />
            <input className={styles.input} type="password" placeholder="Пароль" />
            <input className={styles.input} type="password" placeholder="Повторите пароль" />

            <button className={styles.button}>
                Зарегистрироваться
            </button>

            <div className={styles.link}>
                Уже есть аккаунт?{" "}
                <span
                    className={styles.linkAction}
                    onClick={() => navigate("/login")}
                >
                Войти
                </span>
            </div>
        </div>
    );
}

export default RegisterForm;