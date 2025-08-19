import React from 'react';
import styled from 'styled-components';
import { FaGraduationCap, FaAward, FaUsers, FaHandshake, FaBalanceScale, FaShieldAlt } from 'react-icons/fa';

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

const AboutSection = styled.section`
  background: white;
  border-radius: 15px;
  padding: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const AboutText = styled.div`
  font-size: 18px;
  line-height: 1.8;
  color: #2d3748;
  
  p {
    margin-bottom: 20px;
  }
  
  strong {
    color: #1a365d;
    font-weight: 600;
  }
`;

const StatsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const StatCard = styled.div`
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

const StatNumber = styled.div`
  font-size: 48px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  font-size: 16px;
  color: #4a5568;
  font-weight: 500;
`;

const TeamSection = styled.section`
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #1a365d;
  text-align: center;
  margin-bottom: 40px;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
`;

const TeamCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const TeamPhoto = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  color: white;
`;

const TeamName = styled.h3`
  font-size: 22px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 10px;
`;

const TeamPosition = styled.div`
  font-size: 16px;
  color: #667eea;
  font-weight: 500;
  margin-bottom: 15px;
`;

const TeamDescription = styled.p`
  color: #4a5568;
  line-height: 1.6;
  margin-bottom: 15px;
`;

const TeamExperience = styled.div`
  font-size: 14px;
  color: #2d3748;
  font-weight: 500;
`;

const ValuesSection = styled.section`
  background: white;
  border-radius: 15px;
  padding: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
`;

const ValueCard = styled.div`
  text-align: center;
`;

const ValueIcon = styled.div`
  font-size: 48px;
  color: #667eea;
  margin-bottom: 20px;
`;

const ValueTitle = styled.h4`
  font-size: 20px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 15px;
`;

const ValueDescription = styled.p`
  color: #4a5568;
  line-height: 1.6;
`;

const LicenseSection = styled.section`
  background: linear-gradient(135deg, #1a365d 0%, #2d3748 100%);
  color: white;
  border-radius: 15px;
  padding: 40px;
  text-align: center;
`;

const LicenseTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 15px;
`;

const LicenseText = styled.p`
  font-size: 16px;
  opacity: 0.9;
  line-height: 1.6;
`;

function AboutPage() {
  return (
    <PageContainer>
      <Container>
        <Header>
          <Title>О компании</Title>
          <Subtitle>
            ЛексПрофи - ведущее юридическое агентство, специализирующееся 
            на банкротстве физических лиц в Российской Федерации
          </Subtitle>
        </Header>

        <AboutSection>
          <AboutText>
            <p>
              <strong>ЛексПрофи</strong> — это команда высококвалифицированных юристов, 
              которые уже более 7 лет успешно помогают физическим лицам решать сложные 
              финансовые проблемы через процедуру банкротства.
            </p>
            <p>
              Мы понимаем, что долговые обязательства могут серьезно осложнить жизнь, 
              и поэтому предлагаем профессиональную помощь в их законном решении. 
              Наша миссия — дать людям возможность начать новую финансовую жизнь 
              без долгового бремени.
            </p>
            <p>
              За годы работы мы накопили огромный опыт в области банкротного права 
              и знаем все тонкости российского законодательства. Это позволяет нам 
              гарантировать нашим клиентам успешный результат при соблюдении всех условий.
            </p>
            <p>
              <strong>Наш подход</strong> основан на индивидуальной работе с каждым клиентом. 
              Мы тщательно изучаем финансовую ситуацию, разрабатываем оптимальную стратегию 
              и обеспечиваем полное сопровождение на всех этапах процедуры банкротства.
            </p>
          </AboutText>
        </AboutSection>

        <StatsSection>
          <StatCard>
            <StatNumber>500+</StatNumber>
            <StatLabel>Успешно завершенных дел</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>7</StatNumber>
            <StatLabel>Лет опыта работы</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>98%</StatNumber>
            <StatLabel>Положительных решений суда</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>2.5 млрд</StatNumber>
            <StatLabel>Рублей списанных долгов</StatLabel>
          </StatCard>
        </StatsSection>

        <TeamSection>
          <SectionTitle>Наша команда</SectionTitle>
          <TeamGrid>
            <TeamCard>
              <TeamPhoto>
                <FaBalanceScale />
              </TeamPhoto>
              <TeamName>Александр Петров</TeamName>
              <TeamPosition>Ведущий юрист, партнер</TeamPosition>
              <TeamDescription>
                Специалист по банкротному праву с опытом работы более 10 лет. 
                Кандидат юридических наук, автор публикаций по банкротству физических лиц.
              </TeamDescription>
              <TeamExperience>Опыт: 10+ лет | Дел: 200+</TeamExperience>
            </TeamCard>

            <TeamCard>
              <TeamPhoto>
                <FaGraduationCap />
              </TeamPhoto>
              <TeamName>Мария Сидорова</TeamName>
              <TeamPosition>Старший юрист</TeamPosition>
              <TeamDescription>
                Опытный специалист по арбитражному процессу и банкротству. 
                Магистр права, регулярно повышает квалификацию в области банкротного права.
              </TeamDescription>
              <TeamExperience>Опыт: 7+ лет | Дел: 150+</TeamExperience>
            </TeamCard>

            <TeamCard>
              <TeamPhoto>
                <FaAward />
              </TeamPhoto>
              <TeamName>Дмитрий Козлов</TeamName>
              <TeamPosition>Юрист-консультант</TeamName>
              <TeamPosition>
                Специалист по консультированию и подготовке документов для процедуры банкротства. 
                Имеет большой опыт работы с физическими лицами.
              </TeamPosition>
              <TeamExperience>Опыт: 5+ лет | Дел: 100+</TeamExperience>
            </TeamCard>
          </TeamGrid>
        </TeamSection>

        <ValuesSection>
          <SectionTitle>Наши принципы</SectionTitle>
          <ValuesGrid>
            <ValueCard>
              <ValueIcon><FaHandshake /></ValueIcon>
              <ValueTitle>Честность</ValueTitle>
              <ValueDescription>
                Мы всегда говорим правду о перспективах дела и не даем ложных обещаний. 
                Прозрачность во всех вопросах — основа нашей работы.
              </ValueDescription>
            </ValueCard>

            <ValueCard>
              <ValueIcon><FaUsers /></ValueIcon>
              <ValueTitle>Индивидуальный подход</ValueTitle>
              <ValueDescription>
                Каждый клиент уникален, поэтому мы разрабатываем персональную стратегию 
                для каждого случая, учитывая все особенности ситуации.
              </ValueDescription>
            </ValueCard>

            <ValueCard>
              <ValueIcon><FaShieldAlt /></ValueIcon>
              <ValueTitle>Гарантия качества</ValueTitle>
              <ValueDescription>
                Мы гарантируем высокое качество наших услуг и успешное завершение 
                процедуры при соблюдении всех условий.
              </ValueDescription>
            </ValueCard>
          </ValuesGrid>
        </ValuesSection>

        <LicenseSection>
          <LicenseTitle>Лицензии и сертификаты</LicenseTitle>
          <LicenseText>
            ЛексПрофи имеет все необходимые лицензии для осуществления адвокатской деятельности 
            и оказания юридических услуг в сфере банкротства. Наши специалисты являются 
            членами Адвокатской палаты г. Москвы и регулярно проходят повышение квалификации.
          </LicenseText>
        </LicenseSection>
      </Container>
    </PageContainer>
  );
}

export default AboutPage;