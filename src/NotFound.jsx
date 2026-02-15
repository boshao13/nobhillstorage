import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

// Animations
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  text-align: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
`;

const BackgroundPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 25% 25%, #ff6a00 2px, transparent 2px),
    radial-gradient(circle at 75% 75%, #ff6a00 1px, transparent 1px);
  background-size: 50px 50px;
  opacity: 0.1;
  animation: ${float} 6s ease-in-out infinite;
`;

const Content = styled.div`
  position: relative;
  z-index: 2;
  max-width: 600px;
  animation: ${fadeIn} 1s ease-out;
`;

const ErrorCode = styled.h1`
  font-size: clamp(4rem, 15vw, 12rem);
  font-weight: 900;
  color: #ff6a00;
  margin: 0;
  text-shadow: 0 0 20px rgba(255, 106, 0, 0.5);
  animation: ${float} 3s ease-in-out infinite;
`;

const ErrorMessage = styled.h2`
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  margin: 1rem 0 2rem;
  font-weight: 600;
  color: #ffffff;
`;

const ErrorDescription = styled.p`
  font-size: 1.2rem;
  color: #cccccc;
  margin-bottom: 3rem;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const HomeButton = styled(Link)`
  background: #ff6a00;
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid #ff6a00;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #e55d00;
    border-color: #e55d00;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 106, 0, 0.4);
  }
`;

const BackButton = styled.button`
  background: transparent;
  color: white;
  padding: 1rem 2rem;
  border: 2px solid #ffffff;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: white;
    color: #1a1a1a;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
  }
`;

const StorageIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 2rem;
  animation: ${float} 4s ease-in-out infinite;
`;

const NotFound = () => {
  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <Container>
      <BackgroundPattern />
      <Content>
        <StorageIcon>🔒</StorageIcon>
        <ErrorCode>404</ErrorCode>
        <ErrorMessage>Oops! Storage Unit Not Found</ErrorMessage>
        <ErrorDescription>
          Looks like this page got locked away in storage! The page you're looking for 
          doesn't exist or may have been moved to a different storage unit.
        </ErrorDescription>
        <ButtonGroup>
          <HomeButton to="/">
            🏠 Back to Home
          </HomeButton>
          <BackButton onClick={handleGoBack}>
            ← Go Back
          </BackButton>
        </ButtonGroup>
      </Content>
    </Container>
  );
};

export default NotFound;