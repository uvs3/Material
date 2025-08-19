import React from 'react';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGavel } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #1a365d 0%, #2d3748 100%);
  color: white;
  padding: 40px 0 20px;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 15px;
    color: #63b3ed;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  
  svg {
    margin-right: 10px;
    color: #63b3ed;
    min-width: 16px;
  }
  
  a {
    color: #e2e8f0;
    text-decoration: none;
    
    &:hover {
      color: #63b3ed;
    }
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 15px;
  
  svg {
    margin-right: 10px;
    color: #63b3ed;
  }
`;

const Description = styled.p`
  color: #cbd5e0;
  line-height: 1.6;
  margin-bottom: 15px;
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 20px;
  margin-top: 30px;
  border-top: 1px solid #4a5568;
  color: #a0aec0;
  font-size: 14px;
`;

const WorkingHours = styled.div`
  color: #cbd5e0;
  line-height: 1.6;
  
  strong {
    color: #e2e8f0;
  }
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <Logo>
            <FaGavel />
            ЛексПрофи
          </Logo>
          <Description>
            Профессиональное юридическое агентство, специализирующееся на банкротстве 
            физических лиц. Помогаем решить финансовые проблемы законным путем.
          </Description>
        </FooterSection>
        
        <FooterSection>
          <h3>Контакты</h3>
          <ContactItem>
            <FaPhone />
            <a href="tel:+78001234567">+7 (800) 123-45-67</a>
          </ContactItem>
          <ContactItem>
            <FaEnvelope />
            <a href="mailto:info@lexprofi.ru">info@lexprofi.ru</a>
          </ContactItem>
          <ContactItem>
            <FaMapMarkerAlt />
            <span>г. Москва, ул. Тверская, д. 15, офис 301</span>
          </ContactItem>
        </FooterSection>
        
        <FooterSection>
          <h3>Режим работы</h3>
          <WorkingHours>
            <strong>Пн-Пт:</strong> 9:00 - 18:00<br />
            <strong>Сб:</strong> 10:00 - 16:00<br />
            <strong>Вс:</strong> выходной<br />
            <br />
            <strong>Онлайн-консультации:</strong> круглосуточно
          </WorkingHours>
        </FooterSection>
      </FooterContent>
      
      <Copyright>
        © 2024 ЛексПрофи. Все права защищены. Лицензия на осуществление адвокатской деятельности.
      </Copyright>
    </FooterContainer>
  );
}

export default Footer;