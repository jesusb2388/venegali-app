import React from 'react';

function Home({ setView }) {
  return (
    <div className="home-dashboard">
      <section className="welcome-section">
        <h1>Bienvenido a V-Docs</h1>
        <p>Tu plataforma para la gestión automatizada de comprobantes de retención. Accede a herramientas intuitivas y optimiza tus procesos fiscales de forma segura y eficiente.</p>
      </section>

      <section className="modules-section">
        <h2>Herramientas disponibles</h2>
        <div className="modules-grid">
          
          <div className="module-card iva-card">
            <div className="icon">🧾</div>
            <h3>Generar Retención de IVA</h3>
            <p>Emite comprobantes de retención de IVA con todos los datos fiscales requeridos y descárgalos en formato PDF.</p>
            <button className="primary-button" onClick={() => setView('iva')}>Crear Comprobante</button>
          </div>

          <div className="module-card islr-card disabled-card">
            <div className="icon">📄</div>
            <h3>Generar Retención de ISLR</h3>
            <p>Próximamente podrás generar comprobantes de retención de ISLR de forma automatizada y con validación digital.</p>
            <button className="disabled-button" disabled>Disponible pronto</button>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;