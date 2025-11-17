// emails/newsletter-email.tsx
import React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Button,
  Hr,
  Img,
} from "@react-email/components";

export default function NewsletterEmail({
  subscriberName = "Amiga",
  productName = "Diario de Oración",
  productImage = "",
  discount = "10%",
  logoUrl = "https://res.cloudinary.com/dt6fagha4/image/upload/v1759148895/logo_hbrlmm.jpg", // Cambia por tu dominio real
}) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          {/* Header con logo */}
          <Section style={header}>
            <Img src={logoUrl} alt="AmandoAndo" width="180" style={logoImage} />
            <Text style={tagline}>Inspira tu fe y creatividad cada día</Text>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Text style={greeting}>Hola {subscriberName} 💕</Text>

            <Text style={paragraph}>
              ¡Bienvenida a nuestra comunidad! Estamos emocionadas de tenerte
              aquí.
            </Text>

            <Text style={paragraph}>Cada semana recibirás en tu correo:</Text>

            {/* Lista de beneficios con emojis */}
            <Section style={benefitsList}>
              <Text style={benefitItem}>📖 Inspiración diaria para tu fe</Text>
              <Text style={benefitItem}>
                🎨 Ofertas exclusivas en productos
              </Text>
              <Text style={benefitItem}>💌 Novedades antes que nadie</Text>
              <Text style={benefitItem}>
                ✨ Ideas creativas para tus diarios
              </Text>
            </Section>

            {/* Descuento de bienvenida */}
            <Section style={discountBox}>
              <Text style={discountTitle}>🎁 ¡Regalo de bienvenida!</Text>
              <Text style={discountCode}>BIENVENIDA{discount}</Text>
              <Text style={discountText}>
                Usa este código en tu primera compra
              </Text>
            </Section>

            {/* CTA Button */}
            <Section style={btnContainer}>
              <Button style={button} href="https://amandoando.com">
                Explorar productos
              </Button>
            </Section>

            <Hr style={hr} />

            {/* Cierre amigable */}
            <Text style={paragraph}>
              Si tienes alguna pregunta, estamos aquí para ayudarte. Solo
              responde a este correo 💬
            </Text>

            <Text style={signature}>
              Con amor,
              <br />
              El equipo de AmandoAndo 💖
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              No spam, solo amor y productos increíbles ✨
            </Text>
            <Text style={footerText}>
              © 2025 AmandoAndo. Todos los derechos reservados.
            </Text>
            <Text style={footerText}>
              <Link href="#" style={link}>
                Cancelar suscripción
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Estilos con la paleta de AmandoAndo
const main = {
  backgroundColor: "#FFF5F7",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "0",
  marginBottom: "40px",
  maxWidth: "600px",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};

const header = {
  padding: "40px 24px 302px",
  background: "linear-gradient(135deg, #FFB6D9 0%, #C5A3FF 100%)",
  textAlign: "center" as const,
};

const logo = {
  margin: 0,
  fontSize: "32px",
  fontWeight: "bold",
  color: "#ffffff",
  textAlign: "center" as const,
  letterSpacing: "1px",
};

const logoImage = {
  display: "block",
  margin: "0 auto 16px",
  maxWidth: "180px",
  height: "auto",
};

const tagline = {
  margin: "8px 0 0 0",
  fontSize: "14px",
  color: "#ffffff",
  textAlign: "center" as const,
  opacity: 0.95,
};

const content = {
  padding: "32px 40px",
};

const greeting = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#FF69B4",
  marginTop: "0",
  marginBottom: "20px",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "24px",
  color: "#4A4A4A",
  marginBottom: "16px",
};

const benefitsList = {
  margin: "24px 0",
  padding: "20px",
  backgroundColor: "#FFF9FC",
  borderRadius: "12px",
  border: "2px solid #FFE4F0",
};

const benefitItem = {
  fontSize: "15px",
  lineHeight: "28px",
  color: "#6B4A89",
  margin: "8px 0",
  fontWeight: "500",
};

const discountBox = {
  margin: "32px 0",
  padding: "24px",
  backgroundColor: "#FFF",
  border: "3px dashed #FFB6D9",
  borderRadius: "12px",
  textAlign: "center" as const,
};

const discountTitle = {
  fontSize: "18px",
  fontWeight: "bold",
  color: "#FF69B4",
  margin: "0 0 12px 0",
};

const discountCode = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#9B59B6",
  margin: "12px 0",
  letterSpacing: "2px",
  fontFamily: "monospace",
};

const discountText = {
  fontSize: "14px",
  color: "#888",
  margin: "8px 0 0 0",
};

const btnContainer = {
  textAlign: "center" as const,
  margin: "32px 0",
};

const button = {
  backgroundColor: "#FF69B4",
  borderRadius: "25px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "14px 40px",
  boxShadow: "0 4px 12px rgba(255,105,180,0.3)",
};

const hr = {
  borderColor: "#FFE4F0",
  margin: "32px 0",
};

const signature = {
  fontSize: "16px",
  lineHeight: "24px",
  color: "#9B59B6",
  marginTop: "24px",
  fontStyle: "italic",
};

const footer = {
  padding: "24px 40px",
  backgroundColor: "#FFF9FC",
  borderTop: "1px solid #FFE4F0",
};

const footerText = {
  fontSize: "12px",
  color: "#999",
  lineHeight: "20px",
  textAlign: "center" as const,
  marginBottom: "8px",
};

const link = {
  color: "#FF69B4",
  textDecoration: "underline",
};
