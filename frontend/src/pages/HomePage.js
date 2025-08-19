import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaShieldAlt, FaHandshake, FaClock, FaCheckCircle, FaUsers, FaGavel } from 'react-icons/fa';

const HeroSection = styled.section`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
  padding: 80px 20px;
  text-align: center;
  color: white;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 20px;
  margin-bottom: 30px;
  opacity: 0.9;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: #fff;
  color: #667eea;
  padding: 15px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 18px;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  }
`;

const Section = styled.section`
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 50px;
  color: #1a365d;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 48px;
  color: #667eea;
  margin-bottom: 20px;
`;

const FeatureTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #1a365d;
`;

const FeatureDescription = styled.p`
  color: #4a5568;
  line-height: 1.6;
`;

const StatsSection = styled.section`
  background: linear-gradient(135deg, #1a365d 0%, #2d3748 100%);
  color: white;
  padding: 60px 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
`;

const StatCard = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 48px;
  font-weight: 700;
  color: #63b3ed;
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  font-size: 16px;
  opacity: 0.9;
`;

const ProcessSection = styled.section`
  padding: 80px 20px;
  background: #f7fafc;
`;

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
`;

const ProcessStep = styled.div`
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  position: relative;
  
  &::before {
    content: '${props => props.step}';
    position: absolute;
    top: -15px;
    left: 25px;
    background: #667eea;
    color: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 14px;
  }
`;

const ProcessTitle = styled.h4`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1a365d;
  margin-top: 10px;
`;

const ProcessDescription = styled.p`
  color: #4a5568;
  line-height: 1.5;
  font-size: 14px;
`;

function HomePage() {
  return (
    <>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Банкротство физических лиц</HeroTitle>
          <HeroSubtitle>
            Профессиональная помощь в решении долговых проблем. 
            Законное списание долгов и новый финансовый старт.
          </HeroSubtitle>
          <CTAButton to="/consultation">
            Получить бесплатную консультацию
          </CTAButton>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Почему выбирают нас</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon><FaShieldAlt /></FeatureIcon>
            <FeatureTitle>Гарантия результата</FeatureTitle>
            <FeatureDescription>
              Мы гарантируем успешное завершение процедуры банкротства 
              при соблюдении всех условий
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon><FaHandshake /></FeatureIcon>
            <FeatureTitle>Индивидуальный подход</FeatureTitle>
            <FeatureDescription>
              Каждое дело уникально. Мы разрабатываем персональную 
              стратегию для каждого клиента
            </FeatureDescription>
          </FeatureCard>
          
          <FeatureCard>
            <FeatureIcon><FaClock /></FeatureIcon>
            <FeatureTitle>Быстрое решение</FeatureTitle>
            <FeatureDescription>
              Минимальные сроки подготовки документов и ведения дела 
              в арбитражном суде
            </FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </Section>

      <StatsSection>
        <StatsGrid>
          <StatCard>
            <StatNumber>500+</StatNumber>
            <StatLabel>Успешных дел</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>7</StatNumber>
            <StatLabel>Лет опыта</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>98%</StatNumber>
            <StatLabel>Положительных решений</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>2.5 млрд</StatNumber>
            <StatLabel>Рублей списано долгов</StatLabel>
          </StatCard>
        </StatsGrid>
      </StatsSection>

      <ProcessSection>
        <SectionTitle>Как проходит процедура</SectionTitle>
        <ProcessGrid>
          <ProcessStep step="1">
            <ProcessTitle>Консультация</ProcessTitle>
            <ProcessDescription>
              Бесплатная консультация, анализ документов, 
              оценка перспектив дела
            </ProcessDescription>
          </ProcessStep>
          
          <ProcessStep step="2">
            <ProcessTitle>Подготовка</ProcessTitle>
            <ProcessDescription>
              Сбор необходимых документов, подготовка 
              заявления в арбитражный суд
            </ProcessDescription>
          </ProcessStep>
          
          <ProcessStep step="3">
            <ProcessTitle>Подача заявления</ProcessTitle>
            <ProcessDescription>
              Подача документов в суд, уплата госпошлины 
              и депозита управляющего
            </ProcessDescription>
          </ProcessStep>
          
          <ProcessStep step="4">
            <ProcessTitle>Судебное рассмотрение</ProcessTitle>
            <ProcessDescription>
              Участие в судебных заседаниях, 
              взаимодействие с управляющим
            </ProcessDescription>
          </ProcessStep>
          
          <ProcessStep step="5">
            <ProcessTitle>Завершение</ProcessTitle>
            <ProcessDescription>
              Получение решения суда о списании долгов, 
              новый финансовый старт
            </ProcessDescription>
          </ProcessStep>
        </ProcessGrid>
      </ProcessSection>
    </>
  );
}

export default HomePage;