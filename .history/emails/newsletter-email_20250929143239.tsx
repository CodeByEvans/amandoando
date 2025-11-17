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
  logoUrl = "https://amandoando.com/images/logo.jpg",
  discount = "10%",
  heroImage = "https://amandoando.com/images/hero-newsletter.jpg",
}) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          {/* Hero Section con degradado */}
          <Section style={hero}>
            <Img src={logoUrl} alt="AmandoAndo" width="200" style={logoImage} />

            <Section style={heroContent}>
              <Text style={heroSubtitle}>¡Bienvenida a nuestra comunidad!</Text>
              <Text style={heroTitle}>Únete a nuestra comunidad 💕</Text>
              <Text style={heroDescription}>
                Recibe inspiración diaria, ofertas exclusivas y las últimas
                novedades directamente en tu correo
              </Text>
            </Section>
          </Section>

          {/* White Content Section */}
          <Section style={whiteSection}>
            <Text style={sectionTitle}>¿Qué esperar de esta newsletter?</Text>
            <Text style={sectionSubtitle}>
              Contenido exclusivo diseñado para inspirar tu fe y creatividad
              cada día
            </Text>

            {/* Benefits Grid */}
            <Section style={benefitsGrid}>
              <Section style={benefitRow}>
                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Inspiración y reflexiones para tu diario de oración
                  </Text>
                </Section>

                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Ofertas y descuentos exclusivos para suscriptoras
                  </Text>
                </Section>
              </Section>

              <Section style={benefitRow}>
                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Nuevos productos antes que nadie
                  </Text>
                </Section>

                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Ideas creativas para expresar tu fe
                  </Text>
                </Section>
              </Section>

              <Section style={benefitRow}>
                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Tips de organización y productividad cristiana
                  </Text>
                </Section>

                <Section style={benefitItem}>
                  <Text style={checkmark}>✓</Text>
                  <Text style={benefitText}>
                    Acceso a contenido exclusivo y recursos descargables
                  </Text>
                </Section>
              </Section>
            </Section>

            {/* Welcome Discount Box */}
            <Section style={discountBox}>
              <Text style={discountTitle}>
                🎁 Regalo de bienvenida especial
              </Text>
              <Text style={discountCode}>BIENVENIDA{discount}</Text>
              <Text style={discountDescription}>
                Usa este código en tu primera compra y obtén {discount} de
                descuento
              </Text>
              <Button style={ctaButton} href="https://amandoando.com">
                Explorar productos
              </Button>
            </Section>
          </Section>

          {/* Products Preview Section */}
          <Section style={productsSection}>
            <Text style={productsSectionTitle}>Lo más top ⭐</Text>
            <Text style={productsSectionSubtitle}>
              Los productos favoritos de nuestra comunidad
            </Text>

            <Section style={productsGrid}>
              <Section style={productCard}>
                <Section style={productImagePlaceholder}>
                  <Text style={productEmoji}>📖</Text>
                </Section>
                <Text style={productName}>Diarios de Oración</Text>
                <Text style={productDescription}>
                  Diseños exclusivos para tu día a día
                </Text>
              </Section>

              <Section style={productCard}>
                <Section style={productImagePlaceholder}>
                  <Text style={productEmoji}>📚</Text>
                </Section>
                <Text style={productName}>Cuadernos</Text>
                <Text style={productDescription}>
                  Perfectos para tus notas y reflexiones
                </Text>
              </Section>
            </Section>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerTitle}>
              No spam, solo amor y productos increíbles ✨
            </Text>
            <Hr style={footerHr} />
            <Text style={footerText}>
              © 2025 AmandoAndo. Todos los derechos reservados.
            </Text>
            <Text style={footerText}>
              <Link href="#" style={footerLink}>
                Gestionar preferencias
              </Link>
              {" · "}
              <Link href="#" style={footerLink}>
                Cancelar suscripción
              </Link>
            </Text>
            <Section style={socialLinks}>
              <Link href="#" style={socialLink}>
                Instagram
              </Link>
              {" · "}
              <Link href="#" style={socialLink}>
                Facebook
              </Link>
              {" · "}
              <Link href="#" style={socialLink}>
                TikTok
              </Link>
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Estilos
const main = {
  backgroundColor: "#F5F5F7",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
  padding: "20px 0",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  maxWidth: "600px",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
};

// Hero Section
const hero = {
  background: "linear-gradient(135deg, #9B59B6 0%, #E91E63 50%, #FF6B9D 100%)",
  padding: "48px 40px",
  textAlign: "center" as const,
};

const logoImage = {
  display: "block",
  margin: "0 auto 32px",
  maxWidth: "200px",
  height: "auto",
};

const heroContent = {
  textAlign: "center" as const,
};

const heroSubtitle = {
  fontSize: "14px",
  fontWeight: "600",
  color: "#FFFFFF",
  textTransform: "uppercase" as const,
  letterSpacing: "1.5px",
  margin: "0 0 12px 0",
  opacity: 0.9,
};

const heroTitle = {
  fontSize: "36px",
  fontWeight: "bold",
  color: "#FFFFFF",
  margin: "0 0 16px 0",
  lineHeight: "1.2",
};

const heroDescription = {
  fontSize: "16px",
  color: "#FFFFFF",
  margin: "0",
  lineHeight: "1.5",
  opacity: 0.95,
};

// White Section
const whiteSection = {
  padding: "48px 40px",
  backgroundColor: "#FFFFFF",
};

const sectionTitle = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#2D3748",
  textAlign: "center" as const,
  margin: "0 0 12px 0",
};

const sectionSubtitle = {
  fontSize: "15px",
  color: "#718096",
  textAlign: "center" as const,
  margin: "0 0 40px 0",
  lineHeight: "1.5",
};

// Benefits Grid
const benefitsGrid = {
  margin: "0 0 48px 0",
};

const benefitRow = {
  display: "flex",
  marginBottom: "20px",
};

const benefitItem = {
  display: "flex",
  alignItems: "flex-start",
  flex: "1",
  padding: "0 12px",
};

const checkmark = {
  fontSize: "20px",
  color: "#FFFFFF",
  backgroundColor: "#9B59B6",
  borderRadius: "50%",
  width: "32px",
  height: "32px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: "12px",
  flexShrink: 0,
  textAlign: "center" as const,
  lineHeight: "32px",
  fontWeight: "bold",
};

const benefitText = {
  fontSize: "14px",
  color: "#4A5568",
  lineHeight: "1.6",
  margin: "6px 0 0 0",
};

// Discount Box
const discountBox = {
  backgroundColor: "#FFF5F7",
  border: "3px dashed #FFB6D9",
  borderRadius: "16px",
  padding: "32px",
  textAlign: "center" as const,
  margin: "0 0 48px 0",
};

const discountTitle = {
  fontSize: "18px",
  fontWeight: "bold",
  color: "#9B59B6",
  margin: "0 0 16px 0",
};

const discountCode = {
  fontSize: "32px",
  fontWeight: "bold",
  color: "#E91E63",
  margin: "0 0 12px 0",
  letterSpacing: "3px",
  fontFamily: "monospace",
};

const discountDescription = {
  fontSize: "14px",
  color: "#718096",
  margin: "0 0 24px 0",
};

const ctaButton = {
  backgroundColor: "#E91E63",
  borderRadius: "30px",
  color: "#FFFFFF",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  padding: "14px 40px",
  display: "inline-block",
  boxShadow: "0 4px 14px rgba(233,30,99,0.4)",
};

// Products Section
const productsSection = {
  padding: "48px 40px",
  backgroundColor: "#FAFAFA",
};

const productsSectionTitle = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#2D3748",
  textAlign: "center" as const,
  margin: "0 0 8px 0",
};

const productsSectionSubtitle = {
  fontSize: "15px",
  color: "#718096",
  textAlign: "center" as const,
  margin: "0 0 32px 0",
};

const productsGrid = {
  display: "flex",
  gap: "20px",
};

const productCard = {
  flex: "1",
  backgroundColor: "#FFFFFF",
  borderRadius: "12px",
  padding: "24px",
  textAlign: "center" as const,
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
};

const productImagePlaceholder = {
  width: "100%",
  height: "140px",
  backgroundColor: "#FFE4F0",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
};

const productEmoji = {
  fontSize: "48px",
  margin: 0,
};

const productName = {
  fontSize: "16px",
  fontWeight: "bold",
  color: "#2D3748",
  margin: "0 0 8px 0",
};

const productDescription = {
  fontSize: "13px",
  color: "#718096",
  margin: 0,
  lineHeight: "1.4",
};

// Footer
const footer = {
  padding: "40px",
  backgroundColor: "#2D3748",
  textAlign: "center" as const,
};

const footerTitle = {
  fontSize: "16px",
  color: "#FFFFFF",
  margin: "0 0 24px 0",
  fontWeight: "500",
};

const footerHr = {
  borderColor: "rgba(255,255,255,0.2)",
  margin: "24px 0",
};

const footerText = {
  fontSize: "12px",
  color: "rgba(255,255,255,0.7)",
  margin: "8px 0",
  lineHeight: "1.5",
};

const footerLink = {
  color: "rgba(255,255,255,0.9)",
  textDecoration: "underline",
};

const socialLinks = {
  marginTop: "16px",
};

const socialLink = {
  color: "#FFB6D9",
  textDecoration: "none",
  fontSize: "13px",
  fontWeight: "500",
};
