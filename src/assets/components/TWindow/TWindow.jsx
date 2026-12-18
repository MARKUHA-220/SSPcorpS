import "./TWindow.css";

function Window(props) {
  return (
    <section className="TWindow">
      <div className="TWindowTitle">
        <span>{props.title}</span>
      </div>
      <div className="TWindowContent">{props.children}</div>
    </section>
  );
}

export default Window;
