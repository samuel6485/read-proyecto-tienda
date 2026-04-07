import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3>✨ David Skincare</h3>
          <p>
            Tienda especializada en productos de skincare y dermatología.
            Cuidamos tu piel con las mejores marcas y fórmulas recomendadas
            por especialistas.
          </p>

          <div className="social-links">
            <span>Síguenos en:</span>
            <div className="social-icons">
              <span>📘</span>
              <span>📷</span>
              <span>🎥</span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h4>💎 Beneficios</h4>
          <ul>
            <li>🧴 Skincare Dermatológico</li>
            <li>🔬 Productos Clínicamente Probados</li>
            <li>🌿 Ingredientes Seguros</li>
            <li>💧 Hidratación y Cuidado Facial</li>
            <li>🛡️ Protección para tu Piel</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>📞 Contacto</h4>
          <div className="contact-quick">
            <p>📱 WhatsApp: {import.meta.env.VITE_WHATSAPP_NUMERO}</p>
            <p>📧 Email: {import.meta.env.VITE_EMAIL}</p>
            <p>📍 {import.meta.env.VITE_ADDRESS}</p>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {currentYear} David Skincare. Todos los derechos reservados.
          </p>

          <div className="footer-badges">
            <span className="badge">🧴 Dermatológicamente Probado</span>
            <span className="badge">🌿 Ingredientes Seguros</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;