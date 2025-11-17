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

export default function NewsletterEmail({ subscriberName = "Suscriptor" }) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Text style={logo}>📬 Mi Newsletter</Text>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Text style={greeting}>Hola {subscriberName},</Text>

            <Text style={paragraph}>
              ¡Bienvenido a nuestra newsletter! Estamos encantados de tenerte
              con nosotros.
            </Text>

            <Text style={paragraph}>
              Cada semana recibirás contenido exclusivo, novedades y recursos
              directamente en tu bandeja de entrada.
            </Text>

            {/* CTA Button */}
            <Section style={btnContainer}>
              <Button style={button} href="https://tu-sitio.com">
                Visitar sitio web
              </Button>
            </Section>

            <Hr style={hr} />

            {/* Footer Content */}
            <Text style={paragraph}>
              Si tienes alguna pregunta, no dudes en responder a este email.
            </Text>

            <Text style={paragraph}>¡Hasta pronto! 👋</Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              © 2025 Tu Empresa. Todos los derechos reservados.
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

// Estilos
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
  maxWidth: "600px",
};

const header = {
  padding: "32px 24px",
  backgroundColor: "#0066ff",
};

const logo = {
  margin: 0,
  fontSize: "28px",
  fontWeight: "bold",
  color: "#ffffff",
  textAlign: "center",
};

const content = {
  padding: "0 48px",
};

const greeting = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#333",
  marginTop: "32px",
  marginBottom: "16px",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "26px",
  color: "#555",
  marginBottom: "16px",
};

const btnContainer = {
  textAlign: "center",
  margin: "32px 0",
};

const button = {
  backgroundColor: "#0066ff",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center",
  display: "inline-block",
  padding: "14px 32px",
};

const hr = {
  borderColor: "#e6ebf1",
  margin: "32px 0",
};

const footer = {
  padding: "0 48px",
  marginTop: "32px",
};

const footerText = {
  fontSize: "12px",
  color: "#8898aa",
  lineHeight: "16px",
  textAlign: "center",
  marginBottom: "8px",
};

const link = {
  color: "#0066ff",
  textDecoration: "underline",
};
