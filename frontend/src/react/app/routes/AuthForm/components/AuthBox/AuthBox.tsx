import './auth_box.scss';

type AuthBox = {
    title: string;
    info?: string;
    children: React.ReactNode;
};

/**
 * Обертка для формы
 */
function AuthBox({ title, info, children }: AuthBox) {
    return (
        <div className="auth-box">
            <div className="auth-box__header">
                <h2>{title}</h2>
                {info && <p className="auth-box__info input-small-f">{info}</p>}
            </div>
            <div className="auth-box__content">{children}</div>
        </div>
    );
}

export default AuthBox;
