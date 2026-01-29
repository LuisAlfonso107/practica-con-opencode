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
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .catalogo-title {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
          font-size: 2.5rem;
          font-weight: bold;
        }

        .frutas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
          justify-items: center;
        }

        .loading {
          text-align: center;
          font-size: 1.2rem;
          color: #666;
          padding: 40px;
        }

        .error {
          text-align: center;
          color: #d32f2f;
          padding: 40px;
          font-size: 1.1rem;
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