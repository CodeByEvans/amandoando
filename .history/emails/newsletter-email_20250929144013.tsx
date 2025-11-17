// emails/webinar-email.tsx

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

// --- Props para hacer el email reutilizable ---
interface WebinarEmailProps {
  logoUrl?: string;
  headerImageUrl?: string;
  separatorUrl?: string; // Para la curva blanca
  panelist1Image?: string;
  panelist2Image?: string;
  webinarTitle?: string;
  dateAndTime?: string;
  panelistsNames?: string;
}

export default function WebinarEmail({
  logoUrl = "URL_DE_TU_LOGO_COLIBRI",
  headerImageUrl = "URL_DE_LA_IMAGEN_DEL_HOMBRE_MEDITANDO",
  // Esta es la clave: una imagen (SVG o PNG) que actúa como la curva inferior
  separatorUrl = "URL_DE_IMAGEN_SEPARADOR_CURVO_BLANCO",
  panelist1Image = "URL_IMAGEN_PANELLISTA_1",
  panelist2Image = "URL_IMAGEN_PANELLISTA_2",
  webinarTitle = "How to automate imposition of a message",
  dateAndTime = "January 25, 2025 | 7.00 PM EST",
  panelistsNames = "Ella Becker and Archie Kendal",
}: WebinarEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          {/* 1. SECCIÓN DE ENCABEZADO SUPERIOR (MORADO) */}
          <Section style={header}>
            <Img
              src={logoUrl}
              alt="Hummingbird Logo"
              width="150"
              style={logoImage}
            />
          </Section>

          {/* 2. SECCIÓN DEL CONTENIDO PRINCIPAL DEL HEADER (MORADO) */}
          <Section style={headerContent}>
            <Text style={tag}>Live webinar:</Text>
            <Text style={title}>{webinarTitle}</Text>

            <Text style={details}>
              {panelistsNames} will share their experience regarding
              optimization.
            </Text>
            <Text style={details}>{dateAndTime}</Text>

            <Button style={registerButton} href="URL_DEL_REGISTRO">
              Register now
            </Button>

            {/* Imagen del hombre meditando, flotando a la derecha (requiere truco de tablas) */}
            <Section style={imageContainer}>
              <Img
                src={headerImageUrl}
                alt="Meditating Man"
                width="150"
                style={headerImage}
              />
            </Section>
          </Section>

          {/* 3. SEPARADOR CURVO (BLANCO) - La forma más segura */}
          {/* DEBES crear un PNG o SVG de 600px de ancho con la curva blanca. */}
          <Section style={separatorContainer}>
            <Img
              src={separatorUrl}
              alt="Curved Separator"
              width="600"
              style={separatorImage}
            />
          </Section>

          {/* 4. SECCIÓN DEL CUERPO PRINCIPAL (BLANCO) */}
          <Section style={bodyContent}>
            <Text style={sectionTitle}>What to expect from this webinar</Text>
            <Text style={bodyText}>
              {panelistsNames} have prepared a report on the principles of a
              Message Imposition, and will share their experience regarding
              optimization.
            </Text>

            {/* Lista de Beneficios (Simular la disposición en 2 columnas) */}
            <Section style={bulletsContainer}>
              {/* Esto debe hacerse con una tabla (no disponible en este ejemplo simple) 
                  o con 2 secciones <Section> una al lado de la otra, envueltas en un <div> (que react-email convierte a <mj-column>) */}
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> How to create an
                HTML-template for email.
              </Text>
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> How to automate working
                process.
              </Text>
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> What is responsive
                web-design.
              </Text>
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> Info on useful integrations.
              </Text>
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> Services for testing Emails.
              </Text>
              <Text style={bulletItem}>
                <span style={bulletCheck}>✔</span> Tips to utilize team
                collaboration.
              </Text>
            </Section>

            <Text style={panelistsTitle}>Meet the panelists</Text>
            {/* Panelistas (Necesita columnas/tablas para las imágenes en línea) */}
            <Section style={panelistsContainer}>
              {/* Panelista 1 */}
              <Img
                src={panelist1Image}
                alt="Panelist 1"
                width="100"
                style={panelistImage}
              />
              {/* Panelista 2 */}
              <Img
                src={panelist2Image}
                alt="Panelist 2"
                width="100"
                style={panelistImage}
              />
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// ----------------------------------------------------
// --- ESTILOS ---
// ----------------------------------------------------

const main = {
  backgroundColor: "#f7f7f7", // Fondo gris claro del cuerpo del email
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "40px auto",
  maxWidth: "600px",
  borderRadius: "16px", // Esquina redondeada principal
  overflow: "hidden", // Importante para que el redondeo se vea bien
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
};

// 1. ESTILOS DEL ENCABEZADO
const header = {
  padding: "30px 40px 0",
  backgroundColor: "#5D3E83", // Morado oscuro
  textAlign: "center" as const,
};

const logoImage = {
  margin: "0 auto",
  display: "block",
  filter: "brightness(0) invert(1)", // Truco para hacer el logo blanco (puede no funcionar en todos los clientes)
};

// 2. ESTILOS DEL CONTENIDO DEL HEADER
const headerContent = {
  padding: "0 40px 60px 40px", // Padding inferior para dejar espacio al separador
  backgroundColor: "#5D3E83",
  color: "#ffffff",
  position: "relative" as const, // Para posicionar la imagen (requiere trucos en email)
};

const tag = {
  fontSize: "16px",
  color: "#d1c4e9",
  margin: "20px 0 8px 0",
};

const title = {
  fontSize: "30px",
  fontWeight: "bold",
  margin: "0 0 15px 0",
  lineHeight: "36px",
  maxWidth: "60%", // Para dejar espacio a la imagen
};

const details = {
  fontSize: "15px",
  margin: "0 0 10px 0",
  maxWidth: "60%", // Para dejar espacio a la imagen
  lineHeight: "22px",
};

const registerButton = {
  backgroundColor: "#5D3E83", // Mismo color del fondo
  border: "2px solid #ffffff",
  borderRadius: "6px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 25px",
  margin: "20px 0",
  // Color del botón en el ejemplo: #5D3E83
  backgroundColor: "#673ab7", // Un morado más vivo
};

const imageContainer = {
  // ESTO ES UN TRUCO QUE NO ES 100% COMPATIBLE.
  // Lo más compatible sería usar una tabla de 2 columnas.
  position: "absolute" as const,
  top: "100px",
  right: "40px",
};

const headerImage = {
  // Estilos de la imagen del hombre meditando
  display: "block",
  float: "right" as const, // Solo funciona en Outlook/Webmails
};

// 3. ESTILOS DEL SEPARADOR CURVO
const separatorContainer = {
  margin: "0",
  padding: "0",
  width: "100%",
  lineHeight: "0", // Evita espacios extra debajo de la imagen
};

const separatorImage = {
  display: "block",
  width: "100%", // La imagen debe ser de 600px de ancho
  height: "auto",
};

// 4. ESTILOS DEL CUERPO PRINCIPAL
const bodyContent = {
  padding: "40px 40px 60px 40px",
  backgroundColor: "#ffffff",
};

const sectionTitle = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#333",
  margin: "0 0 20px 0",
};

const bodyText = {
  fontSize: "16px",
  lineHeight: "24px",
  color: "#555",
  marginBottom: "30px",
};

const bulletsContainer = {
  margin: "15px 0 40px 0",
  // Aquí es donde usarías MJ-COLUMN si usaras mjml para la distribución de 2 columnas
};

const bulletItem = {
  fontSize: "15px",
  lineHeight: "28px",
  color: "#555",
  margin: "8px 0",
  paddingLeft: "15px",
  position: "relative" as const,
};

const bulletCheck = {
  color: "#673ab7", // Color del check
  marginRight: "8px",
  fontWeight: "bold",
};

const panelistsTitle = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#333",
  margin: "40px 0 20px 0",
  textAlign: "center" as const,
};

const panelistsContainer = {
  textAlign: "center" as const,
  marginTop: "20px",
};

const panelistImage = {
  display: "inline-block", // Para ponerlos uno al lado del otro
  borderRadius: "50%",
  margin: "0 20px",
  border: "3px solid #673ab7",
};
