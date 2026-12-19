import './Header.css'
import {
    AUTOMATIC_THEME_OPTION,
    SEASONAL_THEME_ENABLED,
    THEME_OPTIONS,
} from "../../themes/themeConfig";

function Header(props) {
    const themeOptions = SEASONAL_THEME_ENABLED
        ? [AUTOMATIC_THEME_OPTION, ...THEME_OPTIONS]
        : THEME_OPTIONS;
    const activeThemeLabel = themeOptions.find(
        (option) => option.id === props.activeTheme
    )?.label;
    const automaticThemeLabel = THEME_OPTIONS.find(
        (option) => option.id === props.automaticTheme
    )?.label;

    return (
        <header className="Header">
            <div className="HeaderLogo">
                <h1>{props.title}</h1>
                <span>{props.subtitle}</span>
            </div>

            <div className="HeaderControls">
                <div className="HeaderStatus">
                    If you see this SYSTEM IS ONLINE
                </div>

                <details className="ThemePicker">
                    <summary className="ThemePickerButton">
                        Тема: {activeThemeLabel}
                    </summary>
                    <div className="ThemePickerMenu">
                        {themeOptions.map((option) => (
                            <button
                                aria-pressed={props.themeMode === option.id}
                                className="ThemePickerOption"
                                key={option.id}
                                onClick={(event) => {
                                    props.onThemeChange(option.id);
                                    event.currentTarget.closest("details").open = false;
                                }}
                                type="button"
                            >
                                {option.label}
                                {option.id === "auto" && (
                                    <span className="ThemePickerHint">
                                        Сейчас: {automaticThemeLabel}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </details>
            </div>
        </header>
    )
}

export default Header