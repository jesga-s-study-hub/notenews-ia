const BLOOD_EDGE =
  "0,0 100,0 100,77 97,77 97,86 95,86 95,81 91,81 91,73 87,73 87,91 85,91 85,96 83,96 83,88 81,88 81,77 76,77 76,83 72,83 72,74 68,74 68,87 66,87 66,100 64,100 64,91 62,91 62,78 57,78 57,83 53,83 53,72 48,72 48,87 46,87 46,94 44,94 44,84 42,84 42,76 37,76 37,81 33,81 33,91 31,91 31,85 29,85 29,73 24,73 24,79 20,79 20,89 18,89 18,97 16,97 16,84 14,84 14,75 9,75 9,83 5,83 5,92 3,92 3,80 0,80";

function HauntedLandscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 960 300"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        fill="#171023"
        d="M0 164h40v-20h40v22h40v-34h40v15h40v28h40v-16h40v19h40v-31h40v20h40v-18h40v25h40v-18h40v-15h40v24h40v-38h40v20h40v18h40v-29h40v17h40v-12h40v28h40v-40h40v23h40v-18h40v32h40v136H0Z"
      />
      <path
        fill="#261936"
        d="M47 236v-82H35v-12h12v-30H35V96H24V83h23v16h12v31h13v-18h12V95h12v29H84v23H71v89Zm772 12V116h-13V99h-13V84h13v8h13V65h12v54h12v-15h12V85h12v30h-12v17h-24v116Z"
      />
      <path
        fill="#392446"
        d="M90 253v-52h9v-9h28v9h9v52Zm62 0v-26h13v-24h12v24h13v12h-13v14Zm599 0v-46h9v-9h26v9h9v46Zm122 0v-23h12v-26h12v26h13v12h-13v11Z"
      />
      <path
        fill="#150e20"
        d="M0 250h90v-9h75v10h92v-13h70v13h88v-9h92v8h92v-12h86v12h102v-8h88v10h85v48H0Z"
      />
      <path
        fill="#53385d"
        d="M0 265h113v4H0Zm147 15h96v4h-96Zm579-13h91v4h-91Zm115 17h119v4H841Z"
      />
      <path
        fill="#2b1c39"
        d="M326 250v-70h12v-12h12v-12h12v-12h12v-12h12v-12h12v-12h12V96h140v12h12v12h12v12h12v12h12v12h12v12h12v12h12v70h-80v-78H406v78Z"
      />
      <path
        fill="#78568b"
        d="M338 180v-12h12v-12h12v-12h12v-12h12v-12h12v-12h12V96h140v12H414v12h-12v12h-12v12h-12v12h-12v12h-12v12Z"
      />
      <path fill="#392447" d="M350 192h44v58h-44Zm216 0h44v58h-44Z" />
      <path
        fill="#9973aa"
        d="M445 193v-14h70v14h14v49h-14v14h-14v-21h-14v21h-14v-21h-14v21h-14v-14h-14v-49Z"
      />
      <path
        fill="#150e20"
        d="M445 202h21v20h-21Zm49 0h21v20h-21Zm-21 20h14v13h-14Z"
      />
      <path fill="#735080" d="M420 274h120v6H420Zm22 15h76v5h-76Z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="construction-page">
      <div className="blood-intro" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points={BLOOD_EDGE} />
        </svg>
      </div>
      <header className="site-header">
        <span className="signature">
          jesga<span className="signature-star">✦</span>
        </span>
        <span className="development-status">
          <span />
          Construindo um novo mundo
        </span>
      </header>
      <section
        className="construction-content"
        aria-labelledby="construction-title"
      >
        <div className="scene" aria-hidden="true">
          <div className="moon" />
          <span className="star star-one">✦</span>
          <span className="star star-two">✧</span>
          <span className="star star-three">✦</span>
          <HauntedLandscape />
        </div>
        <div className="construction-copy">
          <p className="chapter">Uma nova fase está sendo criada</p>
          <h1 id="construction-title">
            Em
            <br />
            <span>construção</span>
            <span className="title-dot">.</span>
          </h1>
          <p className="description">
            Estamos nesse exato momento construindo um site novo para facilitar
            meus estudos com agentes IA
          </p>
          <div className="loading-indicator" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p className="return-message">A próxima aventura começa em breve.</p>
        </div>
      </section>
      <footer className="site-footer">
        <a href="https://www.jessicamarquesdev.com.br/">
          Feito por Jesga &lt;3
        </a>
        <span>Até os melhores mundos começam no escuro.</span>
      </footer>
    </main>
  );
}
