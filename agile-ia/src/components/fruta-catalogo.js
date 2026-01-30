class FrutaCatalogo extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.frutas = []
  }

  connectedCallback() {
    this.cargarFrutas()
  }

  async cargarFrutas() {
    try {
      const response = await fetch('http://localhost:3100/frutas')
      const data = await response.json()
      this.frutas = data.sort((a, b) => a.nombre.localeCompare(b.nombre))
      this.render()
    } catch (error) {
      console.error('Error al cargar las frutas:', error)
      this.renderError()
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .catalogo {
          padding: 24px 16px;
          max-width: 1400px;
          margin: 0 auto;
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fffe 0%, #f0f9ff 100%);
        }

        .catalogo-title {
          text-align: center;
          color: #1a237e;
          margin-bottom: 40px;
          font-size: 2.75rem;
          font-weight: 800;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
          position: relative;
          padding-bottom: 16px;
        }

        .catalogo-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #4CAF50, #8BC34A, #4CAF50);
          border-radius: 2px;
        }

        .frutas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 24px;
          justify-items: center;
          padding: 0 8px;
        }

        .loading {
          text-align: center;
          font-size: 1.3rem;
          color: #546e7a;
          padding: 60px 20px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 12px;
          margin: 20px auto;
          max-width: 400px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .error {
          text-align: center;
          color: #c62828;
          padding: 40px 24px;
          font-size: 1.1rem;
          background: linear-gradient(135deg, #ffebee, #fff3e0);
          border-radius: 16px;
          margin: 40px auto;
          max-width: 500px;
          box-shadow: 0 6px 20px rgba(244, 67, 54, 0.15);
          border: 2px solid rgba(244, 67, 54, 0.2);
        }

        .error p {
          margin: 8px 0;
          line-height: 1.5;
        }

        .error p:last-child {
          font-family: 'Courier New', monospace;
          background: rgba(0, 0, 0, 0.05);
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 0.95rem;
        }
      </style>
      
      <div class="catalogo">
        <h1 class="catalogo-title">Catálogo de Frutas</h1>
        <div class="frutas-grid">
          ${this.frutas.map(fruta => `
            <card-fruta 
              id="${fruta.id}" 
              nombre="${fruta.nombre}" 
              precio="${fruta.precio}" 
              imagen="${fruta.imagen}"
            ></card-fruta>
          `).join('')}
        </div>
      </div>
    `
  }

  renderError() {
    this.shadowRoot.innerHTML = `
      <style>
        .error {
          text-align: center;
          color: #d32f2f;
          padding: 40px;
          font-size: 1.1rem;
        }
      </style>
      <div class="error">
        <p>No se pudieron cargar las frutas. Por favor, asegúrate de que el servidor JSON esté corriendo en el puerto 3100.</p>
        <p>Ejecuta: npm run jsonserver</p>
      </div>
    `
  }
}

customElements.define('fruta-catalogo', FrutaCatalogo)