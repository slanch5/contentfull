import hero from "../assets/hero.svg";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contenful CMS</h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Consequatur reiciendis minus voluptate nihil impedit sapiente porro,
            natus in debitis repellat officia commodi aspernatur eveniet
            consectetur iure, libero fuga dignissimos nisi cum, nesciunt
            necessitatibus possimus! Quisquam debitis numquam, quis pariatur
            voluptas magnam quo impedit nam adipisci. Repudiandae tempora
            accusantium dignissimos ipsum!
          </p>
        </div>
        <div className="img-container">
          <img src={hero} alt="Hero" className="img" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
