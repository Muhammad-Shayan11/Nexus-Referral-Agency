import cubeImg from "@/assets/nexus-cube.png";

export function LoadingScreen({ loading }) {
  return (
    <div className={`loading-screen ${loading ? "is-visible" : "is-hidden"}`} aria-hidden={!loading}>
      <div className="loading-logo-box">
        <img
          src={cubeImg}
          width={558}
          height={468}
          loading="eager"
          decoding="sync"
          alt="Nexus Referral Agency Pakistan"
          className="loading-logo-img"
        />
      </div>
      <p>Nexus Referral Agency</p>
      <div className="loading-line">
        <i />
      </div>
    </div>
  );
}
