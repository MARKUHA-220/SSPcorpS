import { useState } from 'react'
import './Window.css'

function Window(props) {
    const [minimized, setMinimized] = useState(false)
    return (
        <section className="Window">

            <div className="WindowTitle">
                <span>{props.title}</span>
                <div className="WindowButtons">
                    <button onClick={() => setMinimized(!minimized)}>
                        _
                    </button>
                    {/* <button>□</button>
                    <button>×</button> */}
                </div>
            </div>

            {minimized && (
                <div className="WindowContent">
                    {props.children}
                </div>
            )}

        </section>
    )
}

export default Window