import "../styles/SplashScreen.css";

function SplashScreen({ visible }) {
  return (
    <div className={`splash ${visible ? "splash-show" : "splash-hide"}`}>
      <div className="splash-inner">
        <p className="splash-welcome">Selamat Datang</p>
        <h1 className="splash-title">DINO PORTFOLIO</h1>
        <div className="splash-f1"></div>
        <p className="splash-prompt">
          <span className="splash-cursor">_</span>
        </p>
      </div>
      <div className="splash-ground"></div>
    </div>
  );
}

export default SplashScreen;
