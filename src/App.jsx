import "./App.css";

function TopLeftRight() {
  return <div className="top-left-right"></div>;
}

function TopCenter() {
  return (
    <div className="top-center">
      <div className="top-center-contents">Lance Jerald</div>
      <div className="top-center-contents">Laxamana</div>
    </div>
  );
}

function TopRow() {
  return (
    <div className="top-row">
      <TopLeftRight />
      <TopCenter />
      <TopLeftRight />
    </div>
  );
}

function BottomLeftRight() {
  return <div className="bottom-left-right"></div>;
}

function BottomCenter(props) {
  return <div className="bottom-center">{props.text}</div>;
}

function BottomRow() {
  return (
    <div className="bottom-row">
      <BottomLeftRight />
      <BottomCenter text="C-PEITEL3" />
      <BottomCenter text="IT3A" />
      <BottomLeftRight />
    </div>
  );
}

function App() {
  return (
    <div className="main-container">
      
      {/* Top Row */}
      <TopRow />

      {/* Middle Row */}
      <div className="middle-row">
        <div className="middle-left"></div>
        <div className="middle-right">
          <div className="middle-right-box-up"></div>
          <div className="middle-right-box-down"></div>
        </div>
      </div>

      {/* Bottom Row*/}
      <BottomRow />
      
    </div>
  );
}

export default App;