class CardFruta extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  static get observedAttributes() {
    return ['id', 'nombre', 'precio', 'imagen']
  }

  attributeChangedCallback() {
    this.render()
  }

  connectedCallback() {
    this.render()
  }

  render() {
    const id = this.getAttribute('id') || ''
    const nombre = this.getAttribute('nombre') || ''
    const precio = this.getAttribute('precio') || '0'
    const imagen = this.getAttribute('imagen') || ''

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          width: 200px;
          height: 200px;
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .card-content {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 12px;
          background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.3) 100%);
        }

        .fruit-name {
          color: white;
          font-size: 18px;
          font-weight: bold;
          margin: 0;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
        }

        .fruit-price {
          color: #4CAF50;
          font-size: 20px;
          font-weight: bold;
          margin: 0;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
          background-color: rgba(255, 255, 255, 0.9);
          padding: 4px 8px;
          border-radius: 6px;
          align-self: flex-end;
        }
      </style>
      
      <div class="card">
        <div class="card-image" style="background-image: url('${imagen}')"></div>
        <div class="card-content">
          <h3 class="fruit-name">${nombre}</h3>
          <p class="fruit-price">€${parseFloat(precio).toFixed(2)}</p>
        </div>
      </div>
    `
  }
}

customElements.define('card-fruta', CardFruta)