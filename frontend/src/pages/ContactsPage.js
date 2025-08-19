import React, { useState } from 'react';
import styled from 'styled-components';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaTelegram, FaWhatsapp } from 'react-icons/fa';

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

const ContactsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  background: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const ContactForm = styled.div`
  background: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #1a365d;
  margin-bottom: 30px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 25px;
  
  svg {
    margin-right: 15px;
    margin-top: 2px;
    color: #667eea;
    font-size: 20px;
    min-width: 20px;
  }
`;

const ContactContent = styled.div`
  flex: 1;
`;

const ContactLabel = styled.div`
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 5px;
`;

const ContactValue = styled.div`
  color: #4a5568;
  line-height: 1.5;
  
  a {
    color: #667eea;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const WorkingHours = styled.div`
  background: #f7fafc;
  border-radius: 10px;
  padding: 20px;
  margin-top: 30px;
  
  h4 {
    color: #1a365d;
    font-weight: 600;
    margin-bottom: 15px;
  }
  
  .schedule {
    color: #4a5568;
    line-height: 1.6;
    
    strong {
      color: #2d3748;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 25px;
`;

const SocialLink = styled.a`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: #5a67d8;
    transform: translateY(-2px);
  }
  
  &.whatsapp {
    background: #25d366;
    
    &:hover {
      background: #128c7e;
    }
  }
  
  &.telegram {
    background: #0088cc;
    
    &:hover {
      background: #006699;
    }
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 8px;
`;

const Input = styled.input`
  padding: 12px 15px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`;

const TextArea = styled.textarea`
  padding: 12px 15px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`;

const SubmitButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    background: #5a67d8;
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  background: #c6f6d5;
  border: 1px solid #9ae6b4;
  color: #2f855a;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
  text-align: center;
`;

const MapSection = styled.section`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const MapPlaceholder = styled.div`
  width: 100%;
  height: 400px;
  background: #f7fafc;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a5568;
  font-size: 18px;
  margin-top: 20px;
  border: 2px dashed #e2e8f0;
`;

function ContactsPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Имитация отправки формы
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', phone: '', email: '', message: '' });
    
    // Скрыть сообщение об успехе через 5 секунд
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <PageContainer>
      <Container>
        <Header>
          <Title>Контакты</Title>
          <Subtitle>
            Свяжитесь с нами любым удобным способом. Мы готовы ответить 
            на все ваши вопросы и предоставить профессиональную консультацию.
          </Subtitle>
        </Header>

        <ContactsGrid>
          <ContactInfo>
            <SectionTitle>Как с нами связаться</SectionTitle>
            
            <ContactItem>
              <FaPhone />
              <ContactContent>
                <ContactLabel>Телефон</ContactLabel>
                <ContactValue>
                  <a href="tel:+78001234567">+7 (800) 123-45-67</a><br />
                  <small>Звонок по России бесплатный</small>
                </ContactValue>
              </ContactContent>
            </ContactItem>

            <ContactItem>
              <FaEnvelope />
              <ContactContent>
                <ContactLabel>Email</ContactLabel>
                <ContactValue>
                  <a href="mailto:info@lexprofi.ru">info@lexprofi.ru</a>
                </ContactValue>
              </ContactContent>
            </ContactItem>

            <ContactItem>
              <FaMapMarkerAlt />
              <ContactContent>
                <ContactLabel>Адрес офиса</ContactLabel>
                <ContactValue>
                  125009, г. Москва,<br />
                  ул. Тверская, д. 15, офис 301<br />
                  <small>м. Тверская, Пушкинская</small>
                </ContactValue>
              </ContactContent>
            </ContactItem>

            <WorkingHours>
              <h4><FaClock style={{marginRight: '10px'}} />Режим работы</h4>
              <div className="schedule">
                <strong>Понедельник - Пятница:</strong> 9:00 - 18:00<br />
                <strong>Суббота:</strong> 10:00 - 16:00<br />
                <strong>Воскресенье:</strong> выходной<br />
                <br />
                <strong>Онлайн-консультации:</strong> круглосуточно
              </div>
            </WorkingHours>

            <SocialLinks>
              <SocialLink href="https://wa.me/78001234567" className="whatsapp" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </SocialLink>
              <SocialLink href="https://t.me/lexprofi" className="telegram" target="_blank" rel="noopener noreferrer">
                <FaTelegram />
              </SocialLink>
            </SocialLinks>
          </ContactInfo>

          <ContactForm>
            <SectionTitle>Обратная связь</SectionTitle>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Ваше имя *</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Введите ваше имя"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="phone">Телефон *</Label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+7 (999) 123-45-67"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Сообщение *</Label>
                <TextArea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Опишите вашу ситуацию или задайте вопрос..."
                  required
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Отправляем...' : 'Отправить сообщение'}
              </SubmitButton>

              {isSubmitted && (
                <SuccessMessage>
                  Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
                </SuccessMessage>
              )}
            </Form>
          </ContactForm>
        </ContactsGrid>

        <MapSection>
          <SectionTitle>Как нас найти</SectionTitle>
          <MapPlaceholder>
            Здесь будет размещена интерактивная карта с расположением нашего офиса
          </MapPlaceholder>
        </MapSection>
      </Container>
    </PageContainer>
  );
}

export default ContactsPage;