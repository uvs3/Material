import React from 'react';
import styled from 'styled-components';
import { FaFileContract, FaBalanceScale, FaHandshake, FaShieldAlt, FaUsers, FaClock } from 'react-icons/fa';

const PageContainer = styled.div`
  min-height: calc(100vh - 140px);
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  padding: 40px 20px;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const Title = styled.h1`
  font-size: 42px;
  font-weight: 700;
  color: #1a365d;
  margin-bottom: 20px;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: #4a5568;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
`;

const ServiceCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ServiceIcon = styled.div`
  font-size: 48px;
  color: #667eea;
  margin-bottom: 20px;
`;

const ServiceTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 15px;
`;

const ServiceDescription = styled.p`
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 20px;
`;

const ServiceFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 25px;
`;

const ServiceFeature = styled.li`
  color: #2d3748;
  margin-bottom: 8px;
  position: relative;
  padding-left: 20px;
  
  &::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #48bb78;
    font-weight: bold;
  }
`;

const ServicePrice = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 15px;
`;

const ContactButton = styled.a`
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 12px 25px;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #5a67d8;
    transform: translateY(-1px);
  }
`;

const ProcessSection = styled.section`
  background: white;
  border-radius: 15px;
  padding: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const ProcessTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #1a365d;
  text-align: center;
  margin-bottom: 40px;
`;

const ProcessSteps = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
`;

const ProcessStep = styled.div`
  text-align: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 30px;
    right: -15px;
    width: 30px;
    height: 2px;
    background: #e2e8f0;
    
    @media (max-width: 768px) {
      display: none;
    }
  }
  
  &:last-child::after {
    display: none;
  }
`;

const StepNumber = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  font-size: 24px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
`;

const StepTitle = styled.h4`
  font-size: 18px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 10px;
`;

const StepDescription = styled.p`
  color: #4a5568;
  line-height: 1.5;
`;

const WhyChooseSection = styled.section`
  text-align: center;
`;

const WhyChooseTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #1a365d;
  margin-bottom: 40px;
`;

const AdvantagesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
`;

const AdvantageCard = styled.div`
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
`;

const AdvantageIcon = styled.div`
  font-size: 36px;
  color: #667eea;
  margin-bottom: 15px;
`;

const AdvantageTitle = styled.h4`
  font-size: 18px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 10px;
`;

const AdvantageDescription = styled.p`
  color: #4a5568;
  line-height: 1.5;
  font-size: 14px;
`;

function ServicesPage() {
  return (
    <PageContainer>
      <Container>
        <Header>
          <Title>Наши услуги</Title>
          <Subtitle>
            Полный спектр юридических услуг по банкротству физических лиц. 
            Профессиональное сопровождение на всех этапах процедуры.
          </Subtitle>
        </Header>

        <ServicesGrid>
          <ServiceCard>
            <ServiceIcon><FaFileContract /></ServiceIcon>
            <ServiceTitle>Полное сопровождение банкротства</ServiceTitle>
            <ServiceDescription>
              Комплексная услуга "под ключ" - от консультации до получения решения суда о списании долгов.
            </ServiceDescription>
            <ServiceFeatures>
              <ServiceFeature>Бесплатная консультация и анализ документов</ServiceFeature>
              <ServiceFeature>Подготовка всех необходимых документов</ServiceFeature>
              <ServiceFeature>Подача заявления в арбитражный суд</ServiceFeature>
              <ServiceFeature>Представительство в суде</ServiceFeature>
              <ServiceFeature>Взаимодействие с финансовым управляющим</ServiceFeature>
              <ServiceFeature>Сопровождение до завершения процедуры</ServiceFeature>
            </ServiceFeatures>
            <ServicePrice>от 80 000 ₽</ServicePrice>
            <ContactButton href="tel:+78001234567">Заказать услугу</ContactButton>
          </ServiceCard>

          <ServiceCard>
            <ServiceIcon><FaBalanceScale /></ServiceIcon>
            <ServiceTitle>Юридическое сопровождение</ServiceTitle>
            <ServiceDescription>
              Представительство интересов в арбитражном суде и консультационная поддержка.
            </ServiceDescription>
            <ServiceFeatures>
              <ServiceFeature>Представительство в судебных заседаниях</ServiceFeature>
              <ServiceFeature>Подготовка процессуальных документов</ServiceFeature>
              <ServiceFeature>Консультации по телефону и email</ServiceFeature>
              <ServiceFeature>Контроль соблюдения процедуры</ServiceFeature>
              <ServiceFeature>Защита от необоснованных требований</ServiceFeature>
            </ServiceFeatures>
            <ServicePrice>от 50 000 ₽</ServicePrice>
            <ContactButton href="tel:+78001234567">Заказать услугу</ContactButton>
          </ServiceCard>

          <ServiceCard>
            <ServiceIcon><FaHandshake /></ServiceIcon>
            <ServiceTitle>Консультационные услуги</ServiceTitle>
            <ServiceDescription>
              Профессиональные консультации по всем вопросам банкротства физических лиц.
            </ServiceDescription>
            <ServiceFeatures>
              <ServiceFeature>Анализ финансового состояния</ServiceFeature>
              <ServiceFeature>Оценка перспектив банкротства</ServiceFeature>
              <ServiceFeature>Разработка стратегии действий</ServiceFeature>
              <ServiceFeature>Консультации по альтернативам</ServiceFeature>
              <ServiceFeature>Помощь в сборе документов</ServiceFeature>
            </ServiceFeatures>
            <ServicePrice>от 5 000 ₽</ServicePrice>
            <ContactButton href="tel:+78001234567">Получить консультацию</ContactButton>
          </ServiceCard>
        </ServicesGrid>

        <ProcessSection>
          <ProcessTitle>Как мы работаем</ProcessTitle>
          <ProcessSteps>
            <ProcessStep>
              <StepNumber>1</StepNumber>
              <StepTitle>Консультация</StepTitle>
              <StepDescription>
                Бесплатная консультация, анализ ситуации и документов, оценка перспектив дела
              </StepDescription>
            </ProcessStep>

            <ProcessStep>
              <StepNumber>2</StepNumber>
              <StepTitle>Заключение договора</StepTitle>
              <StepDescription>
                Подписание договора на оказание юридических услуг, определение стратегии
              </StepDescription>
            </ProcessStep>

            <ProcessStep>
              <StepNumber>3</StepNumber>
              <StepTitle>Подготовка документов</StepTitle>
              <StepDescription>
                Сбор и подготовка всех необходимых документов для подачи в суд
              </StepDescription>
            </ProcessStep>

            <ProcessStep>
              <StepNumber>4</StepNumber>
              <StepTitle>Подача заявления</StepTitle>
              <StepDescription>
                Подача заявления в арбитражный суд, уплата госпошлины и депозита
              </StepDescription>
            </ProcessStep>

            <ProcessStep>
              <StepNumber>5</StepNumber>
              <StepTitle>Сопровождение</StepTitle>
              <StepDescription>
                Полное сопровождение процедуры до получения решения о списании долгов
              </StepDescription>
            </ProcessStep>
          </ProcessSteps>
        </ProcessSection>

        <WhyChooseSection>
          <WhyChooseTitle>Почему выбирают нас</WhyChooseTitle>
          <AdvantagesGrid>
            <AdvantageCard>
              <AdvantageIcon><FaShieldAlt /></AdvantageIcon>
              <AdvantageTitle>Опыт и надежность</AdvantageTitle>
              <AdvantageDescription>
                Более 7 лет успешной работы в сфере банкротства физических лиц
              </AdvantageDescription>
            </AdvantageCard>

            <AdvantageCard>
              <AdvantageIcon><FaUsers /></AdvantageIcon>
              <AdvantageTitle>Команда профессионалов</AdvantageTitle>
              <AdvantageDescription>
                Квалифицированные юристы со специализацией в банкротном праве
              </AdvantageDescription>
            </AdvantageCard>

            <AdvantageCard>
              <AdvantageIcon><FClock /></AdvantageIcon>
              <AdvantageTitle>Быстрое решение</AdvantageTitle>
              <AdvantageDescription>
                Минимальные сроки подготовки документов и ведения процедуры
              </AdvantageDescription>
            </AdvantageCard>
          </AdvantagesGrid>
        </WhyChooseSection>
      </Container>
    </PageContainer>
  );
}

export default ServicesPage;