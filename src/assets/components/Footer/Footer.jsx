import './Footer.css'

function Footer(props) {
    return (
        <footer className="Footer">
            <p>{props.text}</p>
            <p>© 2001 RETRO.NET — All rights reserved.</p>
        </footer>
    )
}

export default Footer
