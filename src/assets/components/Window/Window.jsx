import './Window.css'

function Window(props) {
    return (
        <section className="Window">

            <div className="WindowTitle">
                <span>{props.title}</span>
                {/* <div className="WindowButtons">
                    <button>_</button>
                    <button>□</button>
                    <button>×</button>
                </div> */}
            </div>

            <div className="WindowContent">
                {props.children}
            </div>

        </section>
    )
}

export default Window