import './Header.css'

function Header(props) {
    return (
        <header className="Header">
            <div className="HeaderLogo">
                <h1>{props.title}</h1>
                <span>{props.subtitle}</span>
            </div>

            <div className="HeaderStatus">
                If you see this SYSTEM IS ONLINE
            </div>
        </header>
    )
}

export default Header