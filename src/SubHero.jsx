// src/SubHero.jsx
import styled from "styled-components";
import { Link as RouterLink } from "react-router-dom";

const Section = styled.section`
  padding: 2.5rem 1rem;
  background: #0f0f0f;
  color: #eaeaea;
  line-height: 1.7;
`;

const Container = styled.div`
  max-width: 980px;
  margin: 0 auto;
`;

const H1 = styled.h1`
  font-size: clamp(1.6rem, 2.2vw, 2.1rem);
  font-weight: 700;
  margin: 0 0 0.75rem 0;
`;

const H2 = styled.h2`
  font-size: clamp(1.2rem, 1.7vw, 1.4rem);
  font-weight: 600;
  margin: 1.5rem 0 0.5rem 0;
`;

const P = styled.p`
  margin: 0.5rem 0;
`;

const List = styled.ul`
  margin: 0.6rem 0 0.2rem 1.2rem;
  list-style: disc;
`;

const A = styled(RouterLink)`
  color: #ff6a00;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const SubHero = () => {
  return (
    <Section aria-labelledby="storage-heading">
      <Container>
        <H1 id="storage-heading">Climate-Controlled Self Storage in Albuquerque, NM</H1>
        <P>
          Nob Hill Storage provides premium, climate-controlled self storage at
          <strong> 4100 Central Ave SE</strong> in the heart of Albuquerque. Our modern,
          indoor facility offers <strong>24/7 secure access</strong>, surveillance, and clean,
          well-lit corridors—ideal for furniture, documents, electronics, and seasonal gear.
        </P>

        <P>
          As a locally owned business, we focus on convenience and protection.
          Reserve online in minutes and access your unit any time. We also carry moving
          supplies—boxes, tape, and bubble wrap—to make packing simple and stress-free.
        </P>

        <H2>Why Choose Nob Hill Storage</H2>
        <List>
          <li><strong>Climate-controlled units</strong> to protect sensitive items year-round</li>
          <li><strong>24/7 secure access</strong> with modern security and lighting</li>
          <li>Easy loading access and convenient Nob Hill location</li>
          <li>Locally owned, customer-first service</li>
        </List>

        <P>
          New to storage? Read more <A to="/about">about us</A> and meet our <A to="/team">team</A>.
          Have questions about unit sizes or availability? <A to="/">Start at the top</A> or scroll to{" "}
          <A to="/" onClick={() => {
            // optional: smooth scroll to contact section if you add a contact section later
            const el = document.querySelector('[name="contact"]');
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}>Contact</A>.
        </P>
      </Container>
    </Section>
  );
};

export default SubHero;
