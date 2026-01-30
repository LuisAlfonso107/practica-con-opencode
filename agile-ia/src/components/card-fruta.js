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
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: #f5f5f5;
        }

        .card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
        }

        .card:active {
          transform: translateY(-2px) scale(1.01);
        }

        .card-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          filter: brightness(1.05);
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
          padding: 14px;
          background: linear-gradient(to bottom, 
            rgba(0,0,0,0.8) 0%, 
            rgba(0,0,0,0.4) 30%, 
            transparent 50%, 
            rgba(0,0,0,0.2) 80%, 
            rgba(0,0,0,0.6) 100%
          );
          box-sizing: border-box;
        }

        .fruit-name {
          color: white;
          font-size: 16px;
          font-weight: 700;
          margin: 0;
          text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.9);
          line-height: 1.2;
          max-width: 90%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fruit-price {
          color: #2E7D32;
          font-size: 18px;
          font-weight: 800;
          margin: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 255, 240, 0.9) 100%);
          padding: 6px 10px;
          border-radius: 8px;
          align-self: flex-end;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(4px);
          border: 1px solid rgba(46, 125, 50, 0.2);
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